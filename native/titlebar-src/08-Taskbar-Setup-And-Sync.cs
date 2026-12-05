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

// Original v0.20.12 source: lines 4162-4522.
internal static partial class StreamShellTitlebarHost
{
    private static ITaskbarList3 taskbarList = null;
    private static readonly HashSet<IntPtr> TaskbarShellWindows = new HashSet<IntPtr>();
    private static readonly Dictionary<IntPtr, int> PendingTaskbarShellIdentityRetries =
        new Dictionary<IntPtr, int>();
    private static readonly Dictionary<string, Icon> TaskbarOverlayIcons =
        new Dictionary<string, Icon>(StringComparer.OrdinalIgnoreCase);
    private static string taskbarLastOverlayMode = null;
    private static string taskbarLastVisibilityMode = "none";
    private static int normalOperaReassertPasses = 0;
    private static int lastShellIdentityAuditTick = Environment.TickCount;

    private static bool IsRegisteredTaskbarShellWindow(IntPtr handle)
    {
        lock (TaskbarShellWindows) return TaskbarShellWindows.Contains(handle);
    }

    private static int CountRegisteredTaskbarShellWindows()
    {
        lock (TaskbarShellWindows) return TaskbarShellWindows.Count;
    }

    private static List<IntPtr> CopyRegisteredTaskbarShellWindows()
    {
        lock (TaskbarShellWindows) return new List<IntPtr>(TaskbarShellWindows);
    }

    private static void PruneStaleTaskbarWindows()
    {
        List<IntPtr> staleShellHandles = new List<IntPtr>();

        lock (TaskbarShellWindows)
        {
            foreach (IntPtr hWnd in TaskbarShellWindows)
            {
                if (hWnd == IntPtr.Zero || !IsWindow(hWnd)) staleShellHandles.Add(hWnd);
            }
            foreach (IntPtr hWnd in staleShellHandles) TaskbarShellWindows.Remove(hWnd);
        }

        if (staleShellHandles.Count > 0)
        {
            lock (PendingTaskbarShellIdentityRetries)
            {
                foreach (IntPtr hWnd in staleShellHandles) PendingTaskbarShellIdentityRetries.Remove(hWnd);
            }
            RemoveNormalOperaTaskbarWindows(staleShellHandles);
        }

        List<IntPtr> shellSnapshot = CopyRegisteredTaskbarShellWindows();

        List<IntPtr> orphans = new List<IntPtr>();
        foreach (IntPtr hWnd in shellSnapshot)
        {
            if (hWnd != IntPtr.Zero && IsWindow(hWnd) && !IsHandleReferencedBySurfaceMaps(hWnd))
            {
                orphans.Add(hWnd);
            }
        }
        foreach (IntPtr hWnd in orphans)
        {
            UnregisterShellWindowIfUnreferenced(hWnd, "reconcile-orphan");
        }
    }


    private static void InitializeTaskbarIntegration()
    {
        LoadOperaDefaultAppIdHint();

        try
        {
            taskbarList = (ITaskbarList3)new CTaskbarList();
            int hr = taskbarList.HrInit();
            LogDiagnostic("taskbar api init hr=0x" + hr.ToString("X8"));
        }
        catch (Exception ex)
        {
            taskbarList = null;
            LogDiagnostic("taskbar api unavailable: " + ex.GetType().Name + ": " + ex.Message);
        }

        try
        {
            string root = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "taskbar-icons");
            string[] providers = new string[] { "youtube", "youtube-music", "netflix", "prime", "disney", "crunchyroll" };
            foreach (string provider in providers)
            {
                string path = Path.Combine(root, provider + ".ico");
                if (!File.Exists(path)) continue;
                TaskbarOverlayIcons[provider] = new Icon(path, 32, 32);
                LoadAltTabIcon(provider, path);
            }

            string shellIconPath = Path.Combine(root, "stream-shell.ico");
            if (File.Exists(shellIconPath))
            {
                LoadAltTabIcon("landing", shellIconPath);
                LoadAltTabIcon("stream-shell", shellIconPath);
            }

            LogDiagnostic(
                "taskbar overlay icons loaded=" + TaskbarOverlayIcons.Count +
                "; alt-tab icons loaded=" + CountAltTabIcons()
            );
        }
        catch (Exception ex)
        {
            LogDiagnostic("taskbar icon load failed: " + ex.GetType().Name + ": " + ex.Message);
        }
    }

    private static void SyncTaskbarIntegration(
        string currentVisibility,
        bool compactLayout,
        TargetInfo leftTarget
    )
    {
        IntPtr foreground = GetForegroundWindow();
        IntPtr root = foreground != IntPtr.Zero ? GetAncestor(foreground, GA_ROOT) : IntPtr.Zero;
        IntPtr foregroundRoot = root != IntPtr.Zero ? root : foreground;
        bool foregroundOpera =
            foregroundRoot != IntPtr.Zero &&
            IsWindow(foregroundRoot) &&
            !IsIconic(foregroundRoot) &&
            IsOperaProcess(GetProcessName(foregroundRoot));

        bool shellForeground =
            foregroundOpera &&
            IsExplicitShellSurfaceHandle(foregroundRoot);

        bool normalBrowserForeground =
            foregroundOpera &&
            !shellForeground &&
            !HasPendingSurfaceClaim();

        if (normalBrowserForeground)
        {
            RegisterNormalOperaWindow(foregroundRoot, "foreground-normal-explicit-trust");
        }

        if (shellForeground && String.Equals(taskbarLastVisibilityMode, "none", StringComparison.OrdinalIgnoreCase))
        {
            normalOperaReassertPasses = Math.Max(normalOperaReassertPasses, 3);
        }

        RetryPendingTaskbarShellIdentities();
        AuditKnownTaskbarShellIdentities();

        if (normalOperaReassertPasses > 0)
        {
            ReassertKnownNormalOperaWindows(true);
            normalOperaReassertPasses--;
        }

        string currentLeftMode;
        lock (StateLock) { currentLeftMode = NativeLeftMode; }

        if (!String.Equals(taskbarLastOverlayMode, currentLeftMode, StringComparison.OrdinalIgnoreCase))
        {
            ApplyTaskbarOverlayToKnownWindows(currentLeftMode);
            taskbarLastOverlayMode = currentLeftMode;
        }

        taskbarLastVisibilityMode = shellForeground ? "shell" : "none";
    }


    private static void AuditKnownTaskbarShellIdentities()
    {
        int now = Environment.TickCount;
        uint elapsed = unchecked((uint)(now - lastShellIdentityAuditTick));
        if (elapsed < 5000)
        {
            return;
        }
        lastShellIdentityAuditTick = now;

        List<IntPtr> windows = CopyRegisteredTaskbarShellWindows();

        foreach (IntPtr hWnd in windows)
        {
            if (hWnd == IntPtr.Zero || !IsWindow(hWnd))
            {
                continue;
            }

            if (HasStreamShellTaskbarIdentity(hWnd))
            {
                continue;
            }

            InvalidateWindowChromeTheme(hWnd);

            bool repaired = ApplyWindowTaskbarIdentity(hWnd);
            if (!repaired)
            {
                lock (PendingTaskbarShellIdentityRetries)
                {
                    int attempts;
                    PendingTaskbarShellIdentityRetries.TryGetValue(hWnd, out attempts);
                    if (attempts < 12)
                    {
                        PendingTaskbarShellIdentityRetries[hWnd] = attempts + 1;
                    }
                }
            }

            LogDiagnostic(
                "taskbar audit repair hwnd=0x" + hWnd.ToInt64().ToString("X") +
                " repaired=" + repaired
            );
        }
    }


    private static void RegisterTaskbarWindow(IntPtr hWnd, string side)
    {
        if (hWnd == IntPtr.Zero || !IsWindow(hWnd))
        {
            return;
        }

        RemoveNormalOperaTaskbarWindow(hWnd);

        bool isNew;
        lock (TaskbarShellWindows)
        {
            isNew = TaskbarShellWindows.Add(hWnd);
        }

        bool shouldApplyIdentity = isNew;
        bool pendingIdentityRetry = false;
        lock (PendingTaskbarShellIdentityRetries)
        {
            if (PendingTaskbarShellIdentityRetries.ContainsKey(hWnd))
            {
                pendingIdentityRetry = true;
                shouldApplyIdentity = true;
            }
        }

        /*
         * Chromium/Explorer may rewrite a popup's window property store after
         * navigation or fullscreen transitions. A successful first claim is
         * therefore not proof that the AppUserModelID will remain intact for the
         * lifetime of the HWND. Claim renewals are deliberately slower than the
         * extension heartbeat; use them as a cheap drift detector and repair only
         * an identity that has actually changed.
         */
        bool identityDrifted = false;
        if (!shouldApplyIdentity)
        {
            identityDrifted = !HasStreamShellTaskbarIdentity(hWnd);
            shouldApplyIdentity = identityDrifted;
        }

        if (!shouldApplyIdentity)
        {
            return;
        }

        if (identityDrifted)
        {
            InvalidateWindowChromeTheme(hWnd);
            LogDiagnostic(
                "taskbar identity drift hwnd=0x" + hWnd.ToInt64().ToString("X") +
                " side=" + (side ?? "unknown")
            );
        }

        bool identityApplied = ApplyWindowTaskbarIdentity(hWnd);

        lock (PendingTaskbarShellIdentityRetries)
        {
            if (identityApplied)
            {
                PendingTaskbarShellIdentityRetries.Remove(hWnd);
            }
            else
            {
                int attempts;
                PendingTaskbarShellIdentityRetries.TryGetValue(hWnd, out attempts);
                if (attempts < 12)
                {
                    PendingTaskbarShellIdentityRetries[hWnd] = attempts + 1;
                }
                else
                {
                    PendingTaskbarShellIdentityRetries.Remove(hWnd);
                }
            }
        }

        LogDiagnostic(
            "taskbar register " + side +
            " hwnd=0x" + hWnd.ToInt64().ToString("X") +
            " identity=" + identityApplied +
            " new=" + isNew +
            " retry=" + pendingIdentityRetry +
            " drift=" + identityDrifted
        );

        normalOperaReassertPasses = Math.Max(normalOperaReassertPasses, 2);

        string mode;
        lock (StateLock) { mode = NativeLeftMode; }
        ApplyTaskbarOverlay(hWnd, mode);
    }


    private static void UnregisterShellWindowIfUnreferenced(IntPtr hWnd, string reason)
    {
        if (hWnd == IntPtr.Zero || IsHandleReferencedBySurfaceMaps(hWnd))
        {
            return;
        }

        bool removed;
        lock (TaskbarShellWindows)
        {
            removed = TaskbarShellWindows.Remove(hWnd);
        }

        lock (PendingTaskbarShellIdentityRetries)
        {
            PendingTaskbarShellIdentityRetries.Remove(hWnd);
        }

        if (!removed)
        {
            return;
        }

        ResetSingleWindowChromeTheme(hWnd);
        RestoreAltTabWindow(hWnd);

        if (IsWindow(hWnd))
        {
            try
            {
                if (taskbarList != null)
                {
                    taskbarList.SetOverlayIcon(hWnd, IntPtr.Zero, "Opera GX");
                }
            }
            catch { }

            RestoreOriginalTaskbarIdentity(hWnd);
        }

        LogDiagnostic(
            "shell unregister " + (reason ?? "unknown") +
            " hwnd=0x" + hWnd.ToInt64().ToString("X")
        );
    }


    private static void RetryPendingTaskbarShellIdentities()
    {
        List<IntPtr> pending;
        lock (PendingTaskbarShellIdentityRetries)
        {
            pending = new List<IntPtr>(PendingTaskbarShellIdentityRetries.Keys);
        }

        foreach (IntPtr hWnd in pending)
        {
            if (hWnd == IntPtr.Zero || !IsWindow(hWnd))
            {
                lock (PendingTaskbarShellIdentityRetries)
                {
                    PendingTaskbarShellIdentityRetries.Remove(hWnd);
                }
                continue;
            }

            RegisterTaskbarWindow(hWnd, "identity-retry");
        }
    }



    private static bool TakeTaskbarRegistrationForNormalWindow(IntPtr handle)
    {
        bool wasShell;
        lock (TaskbarShellWindows) wasShell = TaskbarShellWindows.Remove(handle);
        lock (PendingTaskbarShellIdentityRetries) PendingTaskbarShellIdentityRetries.Remove(handle);
        return wasShell;
    }

    private static void ClearTaskbarOverlay(IntPtr handle, string description)
    {
        if (taskbarList == null) return;
        try { taskbarList.SetOverlayIcon(handle, IntPtr.Zero, description); } catch { }
    }

    private static void ApplyTaskbarOverlayToKnownWindows(string mode)
    {
        List<IntPtr> dead = new List<IntPtr>();
        lock (TaskbarShellWindows)
        {
            foreach (IntPtr hWnd in TaskbarShellWindows)
            {
                if (!IsWindow(hWnd))
                {
                    dead.Add(hWnd);
                    continue;
                }
                ApplyTaskbarOverlay(hWnd, mode);
            }

            foreach (IntPtr hWnd in dead)
            {
                TaskbarShellWindows.Remove(hWnd);
            }
        }
    }

    private static void ApplyTaskbarOverlay(IntPtr hWnd, string mode)
    {
        if (taskbarList == null || hWnd == IntPtr.Zero || !IsWindow(hWnd))
        {
            return;
        }

        try
        {
            Icon icon = null;
            string description = "Stream Shell";
            if (!String.IsNullOrWhiteSpace(mode) && TaskbarOverlayIcons.TryGetValue(mode, out icon))
            {
                description = "Stream Shell - " + mode;
            }

            int hr = taskbarList.SetOverlayIcon(
                hWnd,
                icon != null ? icon.Handle : IntPtr.Zero,
                description
            );

            LogDiagnostic(
                "taskbar overlay hwnd=0x" + hWnd.ToInt64().ToString("X") +
                " mode=" + (mode ?? "none") +
                " hr=0x" + hr.ToString("X8")
            );
        }
        catch (Exception ex)
        {
            LogDiagnostic("taskbar overlay exception: " + ex.GetType().Name + ": " + ex.Message);
        }
    }

    private static void ReleaseTaskbarRegistrations()
    {
        foreach (Icon icon in TaskbarOverlayIcons.Values)
        {
            try { icon.Dispose(); } catch { }
        }
        TaskbarOverlayIcons.Clear();

        if (taskbarList != null && Marshal.IsComObject(taskbarList))
        {
            try { Marshal.FinalReleaseComObject(taskbarList); } catch { }
        }
        taskbarList = null;

        lock (TaskbarShellWindows)
        {
            TaskbarShellWindows.Clear();
        }

        lock (PendingTaskbarShellIdentityRetries)
        {
            PendingTaskbarShellIdentityRetries.Clear();
        }
    }
}
