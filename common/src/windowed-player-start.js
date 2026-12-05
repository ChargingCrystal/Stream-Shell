    let windowedPlayerSettingsRevision = 0;

    let windowedPlayerToggleQueue = Promise.resolve();

    function toggleWindowedPlayerSetting(provider) {
        if (!WINDOWED_PLAYER_PROVIDERS.has(provider)) return;

        const storageKey = getWindowedPlayerStorageKey(provider);
        const scopedStorageKey = (0, ssPlayerPorts.bootstrap.displayScopedStorageKey)(storageKey);
        // Rapid gestures on this page must read the result of the previous write.
        windowedPlayerToggleQueue = windowedPlayerToggleQueue.then(async () => {
            const stored = await chrome.storage.local.get([storageKey, scopedStorageKey]);
            const enabled = (0, ssPlayerPorts.bootstrap.readDisplayScopedSetting)(stored, storageKey, false) === true;
            await chrome.storage.local.set({ [scopedStorageKey]: !enabled });
        }).catch(() => {});
        return windowedPlayerToggleQueue;
    }

    function readWindowedPlayerSettings(storageKey, scopedStorageKey, extension) {
        return chrome.storage.local.get([
            storageKey,
            scopedStorageKey,
            ...(Array.isArray(extension?.storageKeys) ? extension.storageKeys : [])
        ]);
    }

    async function restoreWindowedPlayerSettings(provider, adapter) {
        if (!WINDOWED_PLAYER_PROVIDERS.has(provider)) return;

        if (adapter === undefined) adapter = (0, ssPlayerPorts.providerApi.getProviderAdapter)(provider);
        const extension = adapter?.extensions?.windowedPlayer;
        const storageKey = getWindowedPlayerStorageKey(provider);
        const scopedStorageKey = (0, ssPlayerPorts.bootstrap.displayScopedStorageKey)(storageKey);
        const revision = windowedPlayerSettingsRevision;

        let stored;
        try {
            stored = await readWindowedPlayerSettings(storageKey, scopedStorageKey, extension);
        } catch {
            // Keep the current player settings if storage is unavailable.
            return;
        }
        // The live storage listener has already processed the newer change.
        if (revision !== windowedPlayerSettingsRevision) return;

        try { extension?.hydrate?.(stored); } catch {}
        const enabled = (0, ssPlayerPorts.bootstrap.readDisplayScopedSetting)(stored, storageKey, false) === true;
        syncWindowedPlayerMode(provider, enabled);
    }

    async function startWindowedPlayer() {
        if (!WINDOWED_PLAYER_PROVIDERS.has((0, ssPlayerPorts.nowPlaying.getCurrentProvider)())) return;
        return (0, ssPlayerPorts.providerApi.startProviderFeatureOnce)(`windowed-player:${(0, ssPlayerPorts.nowPlaying.getCurrentProvider)()}`, async () => {
        const provider =
            (0, ssPlayerPorts.nowPlaying.getCurrentProvider)();


        if (
            !provider ||
            !WINDOWED_PLAYER_PROVIDERS.has(
                provider
            )
        ) {
            return;
        }


        const storageKey =
            getWindowedPlayerStorageKey(
                provider
            );


        const scopedStorageKey =
            (0, ssPlayerPorts.bootstrap.displayScopedStorageKey)(
                storageKey
            );


        const adapter =
            (0, ssPlayerPorts.providerApi.getProviderAdapter)(
                provider
            );


        const windowedExtension =
            adapter?.extensions
                ?.windowedPlayer ||
            null;


        // Keep the current display override and its legacy fallback in memory.
        // Reading storage again inside onChanged can finish out of order and
        // overwrite a newer setting after rapid toggles/imports.
        let baseEnabled = false;
        let scopedEnabled;

        try {
            const stored = await readWindowedPlayerSettings(storageKey, scopedStorageKey, windowedExtension);

            baseEnabled = stored[storageKey] === true;
            scopedEnabled = Object.prototype.hasOwnProperty.call(
                stored, scopedStorageKey
            ) ? stored[scopedStorageKey] === true : undefined;

            windowedExtension
                ?.hydrate
                ?.(stored);

        } catch {
        }


        const sync = () => {
            const enabled = scopedEnabled === undefined ? baseEnabled : scopedEnabled;
            syncWindowedPlayerMode(provider, enabled);
        };


        sync();


        chrome.storage.onChanged.addListener(
            (
                changes,
                areaName
            ) => {
                if (
                    areaName !==
                        "local"
                ) {
                    return;
                }


                let changed =
                    false;


                // Apply storage change batches atomically. The scoped value
                // always wins while present, even if the legacy key changes
                // in the same batch. Removing it immediately reveals the
                // latest legacy fallback without an asynchronous read.
                const scopedChanged = Object.prototype.hasOwnProperty.call(
                    changes, scopedStorageKey
                );
                const baseChanged = Object.prototype.hasOwnProperty.call(
                    changes, storageKey
                );

                if (scopedChanged) {
                    const value = changes[scopedStorageKey]?.newValue;
                    scopedEnabled = value === undefined ? undefined : value === true;
                }
                if (baseChanged) {
                    baseEnabled = changes[storageKey]?.newValue === true;
                }
                changed = scopedChanged || (baseChanged && scopedEnabled === undefined);

                if (
                    windowedExtension
                        ?.handleStorageChanges
                        ?.(changes) ===
                    true
                ) {
                    changed =
                        true;
                }


                if (
                    changed
                ) {
                    windowedPlayerSettingsRevision++;
                    sync();
                }
            }
        );


        window.addEventListener(
            "popstate",
            sync
        );


        if (
            typeof windowedExtension
                ?.start ===
                "function"
        ) {
            windowedExtension.start(
                sync
            );
            return;
        }


        if (
            provider ===
                "crunchyroll"
        ) {
            startCrunchyrollWindowedNavigationWatch(
                sync
            );
        }
        });
    }


