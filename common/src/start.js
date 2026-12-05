    /*
     * ============================================================
     * START
     * ============================================================
     */

    async function start() {
        await (0, ssPlayerPorts.bootstrap.waitForDocumentElement)();


        const managed =
            await (0, ssPlayerPorts.bootstrap.waitUntilManaged)();


        if (
            !managed
        ) {
            return;
        }


        /*
         * 0.9.29: the in-page floating navbar is retired. Navigation now
         * lives in the native left titlebar toolbar. Keep only the managed
         * marker here because the provider themes are intentionally scoped
         * to Stream Shell windows.
         */
        await (0, ssPlayerPorts.bootstrap.initializeManagedLayoutProfile)();


        (0, ssPlayerPorts.bootstrap.startManagedMarkerGuard)();


        await (0, ssPlayerPorts.safeMode.initializeProviderSafeMode)();


        await (0, ssPlayerPorts.providerApi.initializeContinueWatchingCompletePercent)();


        (0, ssPlayerPorts.providerApi.startProviderApi)();


        (0, ssPlayerPorts.providerApi.startProviderResourceGovernor)();


        (0, ssPlayerPorts.windowed.startWindowedPlayer)();


        (0, ssPlayerPorts.playback.startPlaybackUtilities)();


        (0, ssPlayerPorts.netflix.startNetflixEnhancements)();


        (0, ssPlayerPorts.crunchyroll.startCrunchyrollEnhancements)();


        (0, ssPlayerPorts.prime.startPrimeEnhancements)();


        (0, ssPlayerPorts.youtube.startYouTubeUtilities)();


        (0, ssPlayerPorts.tracking.startNowPlayingTracking)();
    }


    start();
})();