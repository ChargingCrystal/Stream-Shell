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

// Original v0.20.12 source: lines 7171-7426.
internal static partial class StreamShellTitlebarHost
{
    private static void HandleNativeMessage(string json)
    {
        string type = GetJsonString(json, "type") ?? String.Empty;

        if (type.Equals("shutdown", StringComparison.OrdinalIgnoreCase))
        {
            PerformanceLifecycle("shutdown-command");
            RequestHostShutdown();
            return;
        }

        int protocolVersion = GetJsonInt(json, "protocolVersion", 0);
        if (protocolVersion != TITLEBAR_PROTOCOL_VERSION)
        {
            SetNativeProtocolCompatibility(false);
            LogDiagnostic(
                "protocol mismatch expected=" + TITLEBAR_PROTOCOL_VERSION +
                " received=" + protocolVersion +
                " type=" + type
            );
            ClearPendingSurfaceClaims();
            WriteJson(
                "{\"event\":\"protocol-mismatch\",\"expected\":" + TITLEBAR_PROTOCOL_VERSION +
                ",\"received\":" + protocolVersion + "}"
            );
            if (ControllerHandle != IntPtr.Zero)
            {
                PostMessage(ControllerHandle, WM_APP_SYNC, IntPtr.Zero, IntPtr.Zero);
            }
            return;
        }

        SetNativeProtocolCompatibility(true);

        switch (type.ToLowerInvariant())
        {
        case "hello":
        {
            WriteJson(
                "{\"event\":\"hello-ack\",\"protocolVersion\":" + TITLEBAR_PROTOCOL_VERSION + "}"
            );
            return;
        }

        case "performance-event":
        {
            WritePerformanceIncident(
                GetJsonString(json, "source") ?? "native",
                GetJsonString(json, "kind") ?? "unknown",
                GetJsonInt(json, "durationMs", 0),
                GetJsonBool(json, "visible", false));
            return;
        }

        case "heartbeat":
        {
            MarkPerformanceHeartbeat();
            SendNativeStatus();
            return;
        }

        case "init":
        {
            InitializeNativeDisplayState(json);

            NativeDisplaySnapshot state = new NativeDisplaySnapshot();
            LogDiagnostic(
                "init received protocol=" + TITLEBAR_PROTOCOL_VERSION +
                " layout=" + state.Profile +
                ", leftMode=" + state.LeftMode +
                ", rightMode=" + state.RightMode +
                ", twitchTarget=" + state.TwitchTarget +
                ", visibility=" + state.Visibility
            );

            if (ControllerHandle != IntPtr.Zero)
            {
                PostMessage(ControllerHandle, WM_APP_SYNC, IntPtr.Zero, IntPtr.Zero);
            }

            WriteJson(
                "{\"event\":\"ready\",\"protocolVersion\":" + TITLEBAR_PROTOCOL_VERSION + "}"
            );
            SendNativeStatus();
            return;
        }

        case "provider-buttons":
        {
            int generation = GetJsonInt(json, "generation", 0);
            int count;
            int skippedIcons;
            bool accepted = TryApplyProviderConfig(GetJsonString(json, "payloadB64"), generation, out count, out skippedIcons);
            WriteJson("{\"event\":\"provider-buttons-ack\",\"protocolVersion\":" + TITLEBAR_PROTOCOL_VERSION +
                ",\"generation\":" + generation + ",\"accepted\":" + (accepted ? "true" : "false") +
                ",\"count\":" + count + ",\"skippedIcons\":" + skippedIcons + "}");
            if (accepted && ControllerHandle != IntPtr.Zero)
                PostMessage(ControllerHandle, WM_APP_SYNC, IntPtr.Zero, IntPtr.Zero);
            if (accepted && LeftToolbarHandle != IntPtr.Zero) InvalidateRect(LeftToolbarHandle, IntPtr.Zero, false);
            if (accepted && LeftChromeHandle != IntPtr.Zero) InvalidateRect(LeftChromeHandle, IntPtr.Zero, false);
            if (accepted && RightChromeHandle != IntPtr.Zero) InvalidateRect(RightChromeHandle, IntPtr.Zero, false);
            return;
        }

        case "set-twitch-pane-fullscreen":
        {
            string member = GetJsonString(json, "member") ?? String.Empty;
            bool enabled = GetJsonBool(json, "enabled", false);
            PaneBounds currentPane = ReadRightPaneBounds();
            PaneBounds pane = new PaneBounds(
                GetJsonInt(json, "left", currentPane.Left),
                GetJsonInt(json, "top", currentPane.Top),
                GetJsonInt(json, "width", currentPane.Width),
                GetJsonInt(json, "height", currentPane.Height)
            );
            SetWideTwitchPaneFullscreen(member, enabled, pane);
            return;
        }

        case "reassert-right-pane":
        {
            string selectedMode = GetJsonString(json, "rightMode") ?? String.Empty;
            ReassertWideRightPaneOnce(selectedMode);
            return;
        }

        case "raise-twitch-cluster":
        {
            string selectedMember = GetJsonString(json, "selectedMember") ?? "a";
            RaiseWideTwitchClusterOnce(selectedMember);
            if (ControllerHandle != IntPtr.Zero)
            {
                PostMessage(ControllerHandle, WM_APP_SYNC, IntPtr.Zero, IntPtr.Zero);
            }
            return;
        }

        case "claim-cancel":
        {
            ClearPendingSurfaceClaims();
            return;
        }

        case "claim":
        {
            string claimProfile = GetJsonString(json, "layoutProfile") ?? String.Empty;
            string claimSide = GetJsonString(json, "side") ?? String.Empty;
            string claimMode = GetJsonString(json, "mode") ?? String.Empty;
            string claimMember = GetJsonString(json, "member") ?? String.Empty;
            string titleHint = GetJsonString(json, "titleHint") ?? String.Empty;
            bool hasPaneOverride = !String.IsNullOrWhiteSpace(claimMember);
            PaneBounds claimPane = new PaneBounds(
                GetJsonInt(json, "left", 0),
                GetJsonInt(json, "top", 0),
                GetJsonInt(json, "width", 0),
                GetJsonInt(json, "height", 0)
            );

            QueueSurfaceClaim(
                claimProfile, claimSide, claimMode, claimMember, titleHint, hasPaneOverride, claimPane,
                GetJsonBool(json, "forceRebind", false), GetJsonInt(json, "browserWindowId", 0)
            );
            if (ControllerHandle != IntPtr.Zero)
            {
                PostMessage(ControllerHandle, WM_APP_SYNC, IntPtr.Zero, IntPtr.Zero);
            }
            return;
        }

        case "state":
        {
            UpdateNativeDisplayState(json);

            if (LeftChromeHandle != IntPtr.Zero) InvalidateRect(LeftChromeHandle, IntPtr.Zero, false);
            if (RightChromeHandle != IntPtr.Zero) InvalidateRect(RightChromeHandle, IntPtr.Zero, false);
            if (RightCaptionBlockerHandle != IntPtr.Zero) InvalidateRect(RightCaptionBlockerHandle, IntPtr.Zero, false);
            if (RightSplitChromeHandle != IntPtr.Zero) InvalidateRect(RightSplitChromeHandle, IntPtr.Zero, false);
            if (RightSplitCaptionBlockerHandle != IntPtr.Zero) InvalidateRect(RightSplitCaptionBlockerHandle, IntPtr.Zero, false);
            if (LeftToolbarHandle != IntPtr.Zero) InvalidateRect(LeftToolbarHandle, IntPtr.Zero, false);
            if (RightToolbarHandle != IntPtr.Zero) InvalidateRect(RightToolbarHandle, IntPtr.Zero, false);
            if (ControllerHandle != IntPtr.Zero) PostMessage(ControllerHandle, WM_APP_SYNC, IntPtr.Zero, IntPtr.Zero);
            return;
        }

        case "focus":
        {
            RequestNativeFocus(GetJsonString(json, "side") ?? String.Empty);
            return;
        }

            default:
                // Unknown commands are ignored for forward protocol compatibility.
                return;
        }
    }

}
