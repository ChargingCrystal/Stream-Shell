/* AniList search results use the same neutral Stream Shell card vocabulary.
 * Covers and metadata are public; saving stores them in the independent local
 * external library, not the TMDB watchlist or the Mangayomi app database. */
function streamShellAniListCover(media, className) {
    if (!window.StreamShellAniList.validCover(media.coverUrl)) return null;
    const image = document.createElement("img");
    image.className = className;
    image.src = media.coverUrl;
    image.alt = "";
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    image.decoding = "async";
    return image;
}

function streamShellAniListMeta(media, addedAt = null) {
    const parts = [
        media.mediaType === "anime" ? "Anime" : media.mediaType === "novel" ? "Novel" : "Manga",
        media.year || null,
        media.episodes ? `${media.episodes} episodes` : media.chapters ? `${media.chapters} chapters` : null,
        media.score != null ? `AniList ${media.score}%` : null,
        addedAt ? `Added ${(0, ssLandingPorts.view.formatDateTime)(addedAt)}` : null
    ].filter(Boolean);
    return parts.join(" · ");
}

function streamShellAniListDetails(media) {
    const container = (0, ssLandingPorts.view.createElement)("div", "ss-anilist-details");
    if (media.description) container.appendChild((0, ssLandingPorts.view.createElement)("p", "ss-anilist-description", media.description));
    if (media.genres?.length) container.appendChild((0, ssLandingPorts.view.createElement)("p", "ss-anilist-genres", media.genres.join(" · ")));
    if (media.originalTitle || media.nativeTitle)
        container.appendChild((0, ssLandingPorts.view.createElement)("p", "ss-anilist-alt", [media.originalTitle,media.nativeTitle].filter(Boolean).join(" · ")));
    return container;
}

