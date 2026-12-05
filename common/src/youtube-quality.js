    let youtubeQualityGeneration =
        0;


    function applyYouTubePreferredQuality(
        force = false
    ) {
        if ((0, ssPlayerPorts.safeModeState.isProviderSafeModeEnabled)("youtube")) {
            return;
        }

        if (
            youtubeUtilitySettings[
                YOUTUBE_QUALITY_ENABLED_KEY
            ] ===
                false
        ) {
            return;
        }


        const videoId =
            (0, ssPlayerPorts.nowPlaying.getYouTubeVideoId)();


        if (
            !force &&
            videoId &&
            videoId ===
                youtubeLastQualityVideoId
        ) {
            return;
        }


        const preferred =
            String(
                youtubeUtilitySettings[
                    YOUTUBE_QUALITY_KEY
                ] ||
                "hd1080"
            );


        chrome.runtime.sendMessage({
            type:
                "youtube-set-quality",

            preferred
        })
            .then(
                response => {
                    if (
                        response?.ok &&
                        videoId ===
                            (0, ssPlayerPorts.nowPlaying.getYouTubeVideoId)()
                    ) {
                        youtubeLastQualityVideoId =
                            videoId;
                    }
                }
            )
            .catch(
                () => {}
            );
    }


    function scheduleYouTubePreferredQuality() {
        youtubeLastQualityVideoId =
            "";


        const generation =
            ++youtubeQualityGeneration;

        const videoId =
            (0, ssPlayerPorts.nowPlaying.getYouTubeVideoId)();


        for (
            const timeout
            of [250, 700, 1500, 3000]
        ) {
            setTimeout(
                () => {
                    if (
                        generation !==
                            youtubeQualityGeneration ||
                        videoId !==
                            (0, ssPlayerPorts.nowPlaying.getYouTubeVideoId)() ||
                        !(0, ssPlayerPorts.providerApi.shouldProviderResourceObserveDom)()
                    ) {
                        return;
                    }


                    applyYouTubePreferredQuality(
                        timeout >= 1500
                    );
                },
                timeout
            );
        }
    }


