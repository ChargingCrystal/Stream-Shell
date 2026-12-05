using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.Diagnostics;
using System.IO;
using System.IO.Pipes;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;

// Original v0.20.12 source: lines 3698-3916.
internal static partial class StreamShellTitlebarHost
{
    private static bool IsNativeSettingsOpen { get { return settingsOpen; } }
    private static bool IsNativeVolumeActive { get { return volumeActive; } }
    private static bool IsNativeDisplayInitialized { get { return initialized; } }
    private static string NativeLayoutProfile { get { return layoutProfile; } }
    private static string NativeLeftMode { get { return leftMode; } }
    private static string NativeRightMode { get { return rightMode; } }
    private static string NativeVolumeShortcut { get { return volumeShortcut; } }
    private static string NativeEffectiveVisibility { get { return lastEffectiveVisibility; } }
    private static PaneBounds NativeLeftPane { get { return leftPane; } }
    private static PaneBounds NativeRightPane { get { return rightPane; } }

    private static bool initialized;
    private static string layoutProfile = "wide";
    private static string leftMode = "landing";
    private static string rightMode = "dashboard";
    private static string twitchTarget = "resume";
    private static bool settingsOpen = false;
    private static bool volumeActive = false;
    private static bool fullscreenActive = false;
    private static string volumeShortcut = "Ctrl+Shift+8";
    private static string visibilityMode = "none";
    private static PaneBounds leftPane = new PaneBounds(0, 0, 1920, 1080);
    private static PaneBounds rightPane = new PaneBounds(1920, 0, 1920, 1080);
    private static bool firstSyncLogged;
    private static string nativeVisibilityDiagnosticKey = null;
    private static string lastEffectiveVisibility = "none";

    private static void InitializeNativeDisplayState(string json)
    {
        lock (StateLock)
        {
            leftPane = new PaneBounds(
                GetJsonInt(json, "left", 0),
                GetJsonInt(json, "top", 0),
                GetJsonInt(json, "width", 1920),
                GetJsonInt(json, "height", 1080)
            );

            rightPane = new PaneBounds(
                GetJsonInt(json, "rightLeft", 1920),
                GetJsonInt(json, "rightTop", 0),
                GetJsonInt(json, "rightWidth", 1920),
                GetJsonInt(json, "rightHeight", 1080)
            );

            layoutProfile = GetJsonString(json, "layoutProfile") ?? "wide";
            leftMode = GetJsonString(json, "leftMode") ?? "landing";
            rightMode = GetJsonString(json, "rightMode") ?? "dashboard";
            twitchTarget = GetJsonString(json, "twitchTarget") ?? "resume";
            visibilityMode = GetJsonString(json, "visibilityMode") ?? "none";
            settingsOpen = GetJsonBool(json, "settingsOpen", false);
            volumeActive = GetJsonBool(json, "volumeActive", false);
            fullscreenActive = GetJsonBool(json, "fullscreenActive", false);
            volumeShortcut = GetJsonString(json, "volumeShortcut") ?? "";
            initialized = true;
        }
    }

    private static void UpdateNativeDisplayState(string json)
    {
        lock (StateLock)
        {
            string nextLayoutProfile = GetJsonString(json, "layoutProfile");
            string nextLeft = GetJsonString(json, "leftMode");
            string nextRight = GetJsonString(json, "rightMode");
            string nextTwitchTarget = GetJsonString(json, "twitchTarget");
            string nextVisibility = GetJsonString(json, "visibilityMode");

            if (!String.IsNullOrWhiteSpace(nextLayoutProfile)) layoutProfile = nextLayoutProfile;
            if (!String.IsNullOrWhiteSpace(nextLeft)) leftMode = nextLeft;
            if (!String.IsNullOrWhiteSpace(nextRight)) rightMode = nextRight;
            if (!String.IsNullOrWhiteSpace(nextTwitchTarget)) twitchTarget = nextTwitchTarget;
            if (!String.IsNullOrWhiteSpace(nextVisibility)) visibilityMode = nextVisibility;
            settingsOpen = GetJsonBool(json, "settingsOpen", settingsOpen);
            volumeActive = GetJsonBool(json, "volumeActive", volumeActive);
            fullscreenActive = GetJsonBool(json, "fullscreenActive", fullscreenActive);

            // Display-profile geometry can change while the native host
            // remains connected (for example after docking and reopening
            // Stream Shell). Keep pane discovery synchronized with the
            // extension instead of requiring a native-host restart.
            leftPane = new PaneBounds(
                GetJsonInt(json, "left", leftPane.Left),
                GetJsonInt(json, "top", leftPane.Top),
                GetJsonInt(json, "width", leftPane.Width),
                GetJsonInt(json, "height", leftPane.Height)
            );

            rightPane = new PaneBounds(
                GetJsonInt(json, "rightLeft", rightPane.Left),
                GetJsonInt(json, "rightTop", rightPane.Top),
                GetJsonInt(json, "rightWidth", rightPane.Width),
                GetJsonInt(json, "rightHeight", rightPane.Height)
            );
        }
    }

    private sealed class NativeDisplaySnapshot
    {
        public readonly bool Ready;
        public readonly string Profile;
        public readonly string LeftMode;
        public readonly string RightMode;
        public readonly string TwitchTarget;
        public readonly string Visibility;
        public readonly bool SettingsOpen;
        public readonly bool VolumeActive;
        public readonly bool FullscreenActive;

        public NativeDisplaySnapshot()
        {
            lock (StateLock)
            {
                Ready = IsNativeProtocolCompatible() && initialized;
                Profile = layoutProfile ?? "unknown";
                LeftMode = leftMode ?? "unknown";
                RightMode = rightMode ?? "unknown";
                TwitchTarget = twitchTarget ?? "resume";
                Visibility = visibilityMode ?? "none";
                SettingsOpen = settingsOpen;
                VolumeActive = volumeActive;
                FullscreenActive = fullscreenActive;
            }
        }
    }

    private static PaneBounds ReadRightPaneBounds()
    {
        lock (StateLock) return new PaneBounds(rightPane.Left, rightPane.Top, rightPane.Width, rightPane.Height);
    }

    private static void SyncOverlays()
    {
        if (!initialized || IsHostShuttingDown)
        {
            NotePerformanceVisibility(IsHostShuttingDown ? "shutdown" : "not-initialized");
            HideChromeBackdrop();
            HideRightChrome();
            HideOverlay(LeftToolbarHandle, true);
            return;
        }

        // When WuWa (or another foreign fullscreen app) covers BOTH panes,
        // don't query and mutate all background Opera taskbar/Alt-Tab HWNDs on
        // every tick. No parking/unparking is performed by this fast path.
        // Pending claims must still be given an opportunity to finish.
        if (!HasPendingSurfaceClaim() && IsForeignFullscreenCoveringShell())
        {
            NotePerformanceVisibility("foreign-fullscreen");
            lastEffectiveVisibility = "none";
            HideChromeBackdrop();
            HideRightChrome();
            HideOverlay(LeftToolbarHandle, true);
            MarkNativeFullCoverIdle();
            return;
        }

        NotePerformanceUiPhase("prune");
        PruneStaleSurfaceState();

        PaneBounds left;
        PaneBounds right;
        string currentVisibility;
        string currentRightMode;
        string currentLeftMode;
        string currentLayoutProfile;
        bool currentFullscreenActive;
        lock (StateLock)
        {
            left = new PaneBounds(leftPane.Left, leftPane.Top, leftPane.Width, leftPane.Height);
            right = new PaneBounds(rightPane.Left, rightPane.Top, rightPane.Width, rightPane.Height);
            currentVisibility = visibilityMode;
            currentRightMode = rightMode;
            currentLeftMode = leftMode;
            currentLayoutProfile = layoutProfile;
            currentFullscreenActive = fullscreenActive;
        }

        bool compactLayout = String.Equals(currentLayoutProfile, "compact", StringComparison.OrdinalIgnoreCase);

        if (IsHeartbeatFresh())
        {
            NotePerformanceUiPhase("claims");
            TryCompleteSurfaceClaims(
                left,
                right,
                currentVisibility,
                currentLeftMode,
                currentRightMode,
                currentLayoutProfile
            );
        }
        else if (HasPendingSurfaceClaim())
        {
            /* A stale extension lease may never complete a delayed HWND claim. */
            ClearPendingSurfaceClaims();
        }

        NotePerformanceUiPhase("find-targets");
        TargetInfo leftTarget = compactLayout
            ? FindCompactSurfaceTarget(left, currentLeftMode)
            : FindWideSurfaceTarget(left, "left", currentLeftMode);

        // Mangayomi is an external Flutter HWND. Wide keeps its independently
        // claimed Opera Landing window visible beneath it as the Win32 owner.
        // Use only that proven Landing HWND for chrome geometry/identity; never
        // treat an arbitrary external application as a trusted shell surface.
        if (!compactLayout &&
            String.Equals(currentLeftMode, "mangayomi", StringComparison.OrdinalIgnoreCase))
        {
            leftTarget = FindWideSurfaceTarget(left, "left", "landing");
        }

        bool rightBrowserSurface =
            String.Equals(currentRightMode, "dashboard", StringComparison.OrdinalIgnoreCase) ||
            String.Equals(currentRightMode, "twitch", StringComparison.OrdinalIgnoreCase);

        TargetInfo rightTarget = !compactLayout && rightBrowserSurface
            ? FindWideSurfaceTarget(right, "right", currentRightMode)
            : null;

        TargetInfo twitchTopLeft = null;
        TargetInfo twitchTopRight = null;
        if (!compactLayout && String.Equals(currentRightMode, "twitch", StringComparison.OrdinalIgnoreCase))
        {
            twitchTopLeft = TryBuildTrustedOperaTarget(GetWideTwitchClusterHandle("a"));
            twitchTopRight = TryBuildTrustedOperaTarget(GetWideTwitchClusterHandle("b"));
            // Never attach the Twitch titlebar chrome to C/D just because one
            // of the upper two claims has not completed yet.
            rightTarget = twitchTopLeft ?? twitchTopRight;
        }

        /*
         * Explorer/taskbar identity is never an HWND discovery mechanism now.
         * Only successful extension claims register shell HWNDs. This routine
         * merely repairs identities and keeps observed normal Opera separate.
         */
        NotePerformanceUiPhase("taskbar");
        SyncTaskbarIntegration(currentVisibility, compactLayout, leftTarget);

        string effectiveVisibility = ComputeNativeEffectiveVisibility(
            compactLayout,
            leftTarget,
            currentRightMode,
            right
        );
        lastEffectiveVisibility = effectiveVisibility;

        string visibilityKey =
            currentLayoutProfile + "|" +
            (currentVisibility ?? "none") + ">" + effectiveVisibility + "|" +
            (leftTarget != null ? leftTarget.Handle.ToInt64().ToString("X") : "0") + "|" +
            GetForegroundWindow().ToInt64().ToString("X");

        if (!String.Equals(nativeVisibilityDiagnosticKey, visibilityKey, StringComparison.Ordinal))
        {
            nativeVisibilityDiagnosticKey = visibilityKey;
            LogDiagnostic(
                "visibility layout=" + currentLayoutProfile +
                " browser=" + (currentVisibility ?? "none") +
                " native=" + effectiveVisibility +
                " heartbeat=" + (IsHeartbeatFresh() ? "fresh" : "stale") +
                " leftTarget=" + DescribeTarget(leftTarget) +
                " foreground=" + DescribeWindow(GetForegroundWindow())
            );
        }

        bool explicitShellFullscreen =
            currentFullscreenActive &&
            leftTarget != null &&
            IsTrustedShellTarget(leftTarget) &&
            (
                compactLayout ||
                (
                    String.Equals(effectiveVisibility, "shell", StringComparison.OrdinalIgnoreCase) &&
                    IsCompactForegroundTarget(leftTarget)
                )
            );

        bool spanningShellFullscreen =
            explicitShellFullscreen ||
            (compactLayout
                ? ShouldSuppressChromeForCompactForeground(leftTarget, left)
                : ShouldSuppressChromeForSpanningForeground(effectiveVisibility, left, right));

        if (spanningShellFullscreen)
        {
            SuspendAltTabOwnershipForSpanningFullscreen();
        }
        else
        {
            NotePerformanceUiPhase("alt-tab");
            SyncAltTabIntegration(effectiveVisibility, leftTarget, rightTarget, currentRightMode, left, right);
        }

        // Unlike Discord (RIGHT), Mangayomi is a LEFT Flutter HWND. Adopt it
        // temporarily into Landing's owner graph when selected so an ordinary
        // RIGHT Dashboard click cannot reorder Landing over it. The native
        // timer reconciles ownership even when Chromium sends no focus event.
        NotePerformanceUiPhase("mangayomi-owner");
        SyncMangayomiWideOwner(compactLayout, currentLeftMode, leftTarget);

        // Alt+Tab ownership can itself change sibling HWND z-order. Audit only
        // AFTER owner reconciliation; doing it earlier would be immediately
        // undone by the same native tick.
        // Twitch A-D only: preserve 0.19.24's proven recovery while Twitch
        // is selected. Dashboard restoration is event-driven, never polled.
        if (!compactLayout && !spanningShellFullscreen && IsHeartbeatFresh() &&
            String.Equals(currentRightMode, "twitch", StringComparison.OrdinalIgnoreCase))
        {
            NotePerformanceUiPhase("twitch-z-order");
            RepairWideTwitchClusterZOrder();
        }

        NotePerformanceUiPhase("chrome-theme");
        SyncWindowChromeTheme(effectiveVisibility);

        // True fullscreen hides our own custom chrome only. Compact treats the
        // explicit provider Fullscreen API signal as authoritative even after
        // focus moves to another application. Wide keeps its established
        // foreground/geometry behavior unchanged. The provider HWND itself is
        // never resized or restyled here.
        if (spanningShellFullscreen)
        {
            NotePerformanceVisibility("shell-fullscreen");
            HideChromeBackdrop();
            HideRightChrome();
            HideOverlay(LeftToolbarHandle, true);
            return;
        }

        if (!firstSyncLogged)
        {
            firstSyncLogged = true;
            IntPtr firstForeground = GetForegroundWindow();
            LogDiagnostic(
                "first sync: left=" + DescribeTarget(leftTarget) +
                "; right=" + DescribeTarget(rightTarget) +
                "; foreground=" + DescribeWindow(firstForeground) +
                "; browserVisibility=" + currentVisibility +
                "; nativeVisibility=" + effectiveVisibility
            );
        }

        /*
         * Compact remains strict foreground-only. Wide is split-screen by design:
         * an unrelated foreground window on the opposite pane must not expose
         * Opera's stock titlebar on the still-visible Stream Shell pane. Wide
         * therefore keeps its TOPMOST chrome only while the foreign foreground
         * does not meaningfully overlap the left titlebar band.
         */
        bool showLeftChrome = compactLayout
            ? (!String.Equals(effectiveVisibility, "none", StringComparison.OrdinalIgnoreCase) &&
               IsTrustedShellTarget(leftTarget))
            : CanKeepWideLeftChromeWithForeignForeground(leftTarget);

        NotePerformanceUiPhase("position-chrome");
        if (!showLeftChrome)
        {
            NotePerformanceVisibility(!IsHeartbeatFresh() ? "lease-stale-or-protocol" :
                (leftTarget == null ? "no-left-target" : "foreground-or-occlusion"));
            HideChromeBackdrop();
            HideOverlay(LeftToolbarHandle, true);
        }
        else
        {
            NotePerformanceVisibility("show-left");
            PositionChromeBackdrop(leftTarget);
            PositionOverlay(LeftToolbarHandle, leftTarget, true);
        }

        /* Right Dashboard chrome is HWND-owned/non-TOPMOST and therefore keeps
         * the established side-by-side behavior while unrelated windows cover it
         * naturally through the owner z-order. */
        if (!compactLayout && ShouldShowRightChrome(rightTarget, currentRightMode))
        {
            PositionRightChrome(rightTarget);
            if (String.Equals(currentRightMode, "twitch", StringComparison.OrdinalIgnoreCase) &&
                twitchTopLeft != null && twitchTopRight != null &&
                ShouldShowRightChrome(twitchTopRight, currentRightMode))
            {
                PositionRightSplitChrome(twitchTopRight);
            }
            else
            {
                HideRightSplitChrome();
            }
        }
        else
        {
            HideRightChrome();
        }
    }


}
