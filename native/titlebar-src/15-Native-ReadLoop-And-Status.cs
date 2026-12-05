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

// Original v0.20.12 source: lines 7050-7170.
internal static partial class StreamShellTitlebarHost
{
    private static void ReadLoop()
    {
        try
        {
            while (!IsHostShuttingDown)
            {
                NotePerformanceReaderState("waiting-input");
                string json = ReadMessage();
                if (json == null)
                {
                    NotePerformanceReaderState("eof");
                    PerformanceLifecycle("reader-eof");
                    break;
                }

                if (IsHostShuttingDown) break;

                try
                {
                    BeginPerformanceCommand(json);
                    HandleNativeMessage(json);
                }
                catch (Exception ex)
                {
                    // A malformed or failing single message must not tear down
                    // the native port and orphan all claimed browser surfaces.
                    LogNativeFailure("native-message", ex);
                    // Do not parse the same malformed input again in the
                    // exception handler: that could raise and exit ReadLoop.
                    WriteJson("{\"event\":\"native-command-error\"}");
                }
                finally { EndPerformanceCommand(); }
            }
        }
        catch (Exception ex)
        {
            // EOF/disconnect is expected, but exceptions are essential evidence.
            NotePerformanceReaderState("fault");
            PerformanceLifecycle("reader-fault");
            LogNativeFailure("native-reader", ex);
        }
        finally
        {
            RequestHostShutdown();
        }
    }

    private static void SendNativeStatus()
    {
        NativeDisplaySnapshot state;
        SurfaceClaimStatus claims;
        int heartbeatTick;
        bool compatible;
        bool mangayomiIconLoaded;
        lock (StateLock)
        {
            state = new NativeDisplaySnapshot();
            claims = new SurfaceClaimStatus();
            ReadNativeProtocolLease(out compatible, out heartbeatTick);
            mangayomiIconLoaded = HasNativeTitlebarIcon("mangayomi");
        }

        int shellCount = CountRegisteredTaskbarShellWindows();
        uint heartbeatAgeMs = unchecked((uint)(Environment.TickCount - heartbeatTick));

        WriteJson(
            "{\"event\":\"status\",\"protocolVersion\":" + TITLEBAR_PROTOCOL_VERSION +
            ",\"protocolCompatible\":" + (compatible ? "true" : "false") +
            ",\"layoutProfile\":\"" + JsonEscape(state.Profile) +
            "\",\"twitchTarget\":\"" + JsonEscape(state.TwitchTarget) +
            "\",\"leftMode\":\"" + JsonEscape(state.LeftMode) +
            "\",\"browserVisibility\":\"" + JsonEscape(state.Visibility) +
            "\",\"effectiveVisibility\":\"" + JsonEscape(NativeEffectiveVisibility ?? "none") +
            "\",\"fullscreenActive\":" + (state.FullscreenActive ? "true" : "false") +
            ",\"heartbeatFresh\":" + (IsHeartbeatFresh() ? "true" : "false") +
            ",\"heartbeatAgeMs\":" + heartbeatAgeMs +
            ",\"callbackFailures\":" + NativeCallbackFailures +
            ",\"commandFailures\":" + NativeCommandFailures +
            ",\"fullscreenIdleSkips\":" + NativeFullCoverIdlePasses +
            ",\"slowOverlaySyncs\":" + NativeSlowSyncs +
            ",\"mangayomiTitlebarIconLoaded\":" + (mangayomiIconLoaded ? "true" : "false") +
            ",\"mangayomiWideChromeRepairs\":" + CountMangayomiWideChromeRepairs() +
            ",\"mangayomiWideOwnerAttached\":" + (IsMangayomiWideOwnerAttached() ? "true" : "false") +
            ",\"mangayomiWideOwnerAttaches\":" + CountMangayomiWideOwnerAttaches() +
            ",\"leftChromeVisible\":" + (LeftChromeHandle != IntPtr.Zero && IsWindowVisible(LeftChromeHandle) ? "true" : "false") +
            ",\"leftToolbarVisible\":" + (LeftToolbarHandle != IntPtr.Zero && IsWindowVisible(LeftToolbarHandle) ? "true" : "false") +
            ",\"compactSurfaces\":" + claims.CompactCount +
            ",\"compactSurfaceMap\":\"" + JsonEscape(claims.CompactMap) +
            "\",\"wideSurfaces\":" + claims.WideCount +
            ",\"wideSurfaceMap\":\"" + JsonEscape(claims.WideMap) +
            "\",\"twitchClusterMembers\":" + claims.TwitchClusterCount +
            ",\"twitchClusterMap\":\"" + JsonEscape(claims.TwitchClusterMap) +
            "\",\"shellWindows\":" + shellCount +
            ",\"pendingClaims\":" + claims.PendingCount +
            ",\"pendingClaimKeys\":\"" + JsonEscape(claims.PendingKeys) +
            "\",\"foreground\":\"" + JsonEscape(DescribeWindow(GetForegroundWindow())) + "\"}"
        );
    }


}
