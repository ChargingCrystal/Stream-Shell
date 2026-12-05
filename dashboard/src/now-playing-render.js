const nowPlayingByProvider = {};
let startupNowPlayingChanges = new Set();

function readDashboardNowPlaying(provider) {
    const media = nowPlayingByProvider[provider];
    if (!media) return null;
    const { currentTime, duration, playbackState, updatedAt } = media;
    return { currentTime, duration, playbackState, updatedAt };
}

function renderNowPlaying() {
    const leftMode = (0, ssDashboardPorts.state.readDashboardLeftMode)();
    const provider =
        (0, ssDashboardPorts.providerIdentity.hasDashboardProvider)(
            leftMode
        )
            ? leftMode
            : null;


    const media =
        provider
            ? nowPlayingByProvider[
                provider
            ]
            : null;


    renderProviderPlaybackIndicators();


    if (
        !media?.title
    ) {
        (0, ssDashboardPorts.presentation.setContextualControlVisible)(
            nowPlayingSlot,
            nowPlayingPanel,
            false
        );


        nowPlayingPanel.classList.add(
            "empty"
        );


        nowPlayingPanel.removeAttribute(
            "data-provider"
        );


        nowPlayingPanel.dataset.playbackState =
            "unknown";


        nowPlayingPanel.setAttribute(
            "aria-disabled",
            "true"
        );


        nowPlayingPanel.tabIndex =
            -1;


        nowPlayingPanel.title =
            "No active player";


        nowPlayingTitle.textContent =
            "Nothing playing";


        nowPlayingState.textContent =
            "—";


        if (
            nowPlayingRating
        ) {
            nowPlayingRating.hidden =
                true;
            nowPlayingRating.textContent =
                "";
            delete nowPlayingRating.dataset.identity;
            delete nowPlayingRating.dataset.ratingKind;
            nowPlayingPanel.classList.remove(
                "has-rating"
            );
        }


        nowPlayingProgress.style.width =
            "0%";


        nowPlayingTime.textContent =
            "--:-- / --:--";


        setNowPlayingArtwork(
            ""
        );


        refreshNowPlayingMarquee();

        return;
    }


    const playbackState =
        String(
            media.playbackState ||
            "unknown"
        );


    const currentTime =
        getLiveNowPlayingCurrentTime(
            media
        );


    const duration =
        Number(
            media.duration
        );


    const hasCurrentTime =
        Number.isFinite(
            currentTime
        ) &&
        currentTime >= 0;


    const hasDuration =
        Number.isFinite(
            duration
        ) &&
        duration > 0;


    const progress =
        (
            hasCurrentTime &&
            hasDuration
        )
            ? Math.max(
                0,
                Math.min(
                    100,
                    currentTime /
                    duration *
                    100
                )
            )
            : 0;


    const sessionAge =
        formatSessionAge(
            media.sessionStartedAt
        );


    (0, ssDashboardPorts.presentation.setContextualControlVisible)(
        nowPlayingSlot,
        nowPlayingPanel,
        true
    );


    nowPlayingPanel.classList.remove(
        "empty"
    );


    nowPlayingPanel.dataset.provider =
        provider;


    if (
        nowPlayingSettingsButton
    ) {
        const providerName =
            (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) ||
            provider;


        nowPlayingSettingsButton.title =
            `${providerName} settings`;


        nowPlayingSettingsButton.setAttribute(
            "aria-label",
            `Open ${providerName} settings`
        );
    }


    nowPlayingPanel.dataset.playbackState =
        playbackState;


    nowPlayingPanel.setAttribute(
        "aria-disabled",
        "false"
    );


    nowPlayingPanel.tabIndex =
        0;


    nowPlayingPanel.title =
        `Return to ${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider}`;


    const displayTitle =
        provider ===
            "netflix"
            ? normalizeNowPlayingArtworkQuery(
                media.title
            ) ||
                String(
                    media.title
                ).trim()
            : String(
                media.title
            ).trim();


    nowPlayingTitle.textContent =
        displayTitle;


    nowPlayingState.textContent =
        [
            getPlaybackLabel(
                playbackState
            ),
            sessionAge
        ]
            .filter(Boolean)
            .join(
                " · "
            );


    nowPlayingProgress.style.width =
        `${progress}%`;


    nowPlayingTime.textContent =
        `${formatPlaybackTime(
            hasCurrentTime
                ? currentTime
                : null
        )} / ${formatPlaybackTime(
            hasDuration
                ? duration
                : null
        )}`;


    applyNowPlayingArtwork(
        provider,
        provider ===
            "netflix"
            ? {
                ...media,
                title:
                    displayTitle
            }
            : media
    );


    applyNowPlayingRating(
        provider,
        provider ===
            "netflix"
            ? {
                ...media,
                title:
                    displayTitle
            }
            : media
    ).catch(
        () => {}
    );


    refreshNowPlayingMarquee();
}

function updateNowPlayingEntry(provider, value) {
    if (value?.title) nowPlayingByProvider[provider] = value;
    else delete nowPlayingByProvider[provider];
}

function handleNowPlayingStorageChanges(changes, areaName) {
    if (areaName !== "local") return;
    let changed = false;
    for (const [provider, key] of Object.entries(ssDashboardPorts.providerIdentity.NOW_PLAYING_KEYS)) {
        if (!Object.hasOwn(changes, key)) continue;
        startupNowPlayingChanges?.add(provider);
        updateNowPlayingEntry(provider, changes[key].newValue);
        changed = true;
    }
    if (changed) renderNowPlaying();
}

async function loadNowPlaying() {
    const providerKeys = Object.entries(ssDashboardPorts.providerIdentity.NOW_PLAYING_KEYS);
    try {
        const stored = await chrome.storage.local.get(providerKeys.map(([, key]) => key));
        for (const [provider, key] of providerKeys) {
            if (!startupNowPlayingChanges.has(provider)) updateNowPlayingEntry(provider, stored[key]);
        }
        renderNowPlaying();
    } finally {
        startupNowPlayingChanges = null;
    }
}

chrome.storage.onChanged.addListener(handleNowPlayingStorageChanges);

syncNowPlayingWidth();


if (
    typeof ResizeObserver ===
    "function"
) {
    new ResizeObserver(
        () => {
            syncNowPlayingWidth();
            refreshNowPlayingMarquee();
        }
    ).observe(
        statusGroup
    );
}


window.addEventListener(
    "resize",
    () => {
        syncNowPlayingWidth();
        refreshNowPlayingMarquee();
    }
);


loadNowPlaying()
    .catch(
        () => {}
    );


let nowPlayingProgressTimer = null;

function scheduleNowPlayingProgressRefresh(
    immediate = false
) {
    if (nowPlayingProgressTimer !== null) {
        clearTimeout(nowPlayingProgressTimer);
        nowPlayingProgressTimer = null;
    }

    // Native windows cover this Dashboard for hours while the Twitch scripts
    // remain independent. Do not wake this renderer just to reschedule itself.
    // visibilitychange below re-arms progress immediately when it reappears.
    if (document.visibilityState === "hidden") return;

    nowPlayingProgressTimer = setTimeout(
        () => {
            nowPlayingProgressTimer = null;
            if (document.visibilityState !== "hidden") {
                refreshNowPlayingProgress();
                scheduleNowPlayingProgressRefresh();
            }
        },
        immediate ? 0 : 1000
    );
}

scheduleNowPlayingProgressRefresh();

document.addEventListener(
    "visibilitychange",
    () => {
        scheduleNowPlayingProgressRefresh(
            document.visibilityState !==
                "hidden"
        );
    }
);


