    function syncWindowedPlayerMode(
        provider,
        enabled
    ) {
        const effectiveEnabled = Boolean(enabled) &&
            !(0, ssPlayerPorts.safeModeState.isProviderSafeModeEnabled)(provider);

        const adapter =
            (0, ssPlayerPorts.providerApi.getProviderAdapter)(
                provider
            );


        const adapterSync =
            adapter?.extensions
                ?.windowedPlayer
                ?.sync;


        if (
            typeof adapterSync ===
                "function"
        ) {
            return adapterSync(
                effectiveEnabled
            );
        }


        const active =
            effectiveEnabled &&
            isWindowedPlayerWatchContext(
                provider
            );


        setWindowedPlayerRootMarker(
            provider,
            active
        );


        return active;
    }


