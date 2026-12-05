/*
 * ============================================================
 * CLICK ROUTER
 * ============================================================
 */

document.addEventListener(
    "click",
    event => {
        if (event.target.closest?.(".ss-choice-menu")) return;
        if (
            document.body.dataset.layoutProfile === "compact" &&
            event.target.closest?.("#compact-home-runtime-root")
        ) {
            return;
        }

        const insideSettings =
            event.target.closest?.(
                "#settings-center"
            );


        if (
            insideSettings
        ) {
            if (
                (0, ssDashboardPorts.settings.handleSettingsClick)(
                    event
                )
            ) {
                event.stopImmediatePropagation();
            }


            return;
        }


        if (
            (0, ssDashboardPorts.settings.handleSettingsClick)(
                event
            )
        ) {
            event.stopImmediatePropagation();
            return;
        }


        event.stopImmediatePropagation();


        const nowPlayingTarget =
            event.target.closest(
                "#now-playing"
            );


        if (nowPlayingTarget && (0, ssDashboardPorts.nowPlaying.activateDashboardNowPlaying)(event)) {
            return;
        }

        const button =
            event.target.closest(
                "button"
            );


        if (
            !button
        ) {
            return;
        }


        event.preventDefault();


        const provider =
            button.dataset.provider;


        if (
            provider &&
            (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(
                provider
            )
        ) {
            (0, ssDashboardPorts.discovery.openProvider)(
                provider
            );


            return;
        }


        if (
            button.id ===
            "reload-left"
        ) {
            chrome.runtime.sendMessage({
                type:
                    "dashboard-reload-left"
            });


            return;
        }


        if (
            button.id ===
            "kill-shell"
        ) {
            chrome.runtime.sendMessage({
                type:
                    "dashboard-kill-stream-shell"
            });
        }
    },

    true
);
