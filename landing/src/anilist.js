function streamShellAniListResultCard(media, saved, generation) {
    const row = (0, ssLandingPorts.view.createElement)("article", "media-item ss-anilist-row");
    const cover = (0, ssLandingPorts.cards.streamShellAniListCover)(media, "ss-anilist-cover") || (0, ssLandingPorts.view.createElement)("div", "ss-anilist-cover ss-anilist-cover-empty", "◈");
    const main = (0, ssLandingPorts.view.createElement)("div", "media-item-main");
    const heading = (0, ssLandingPorts.view.createElement)("div", "media-item-title-row");
    heading.append((0, ssLandingPorts.view.createElement)("span", "media-item-title", media.title),
        (0, ssLandingPorts.view.createElement)("span", "media-item-type", media.mediaType));
    main.append(heading, (0, ssLandingPorts.view.createElement)("div", "media-item-meta", (0, ssLandingPorts.cards.streamShellAniListMeta)(media)));
    const actions = (0, ssLandingPorts.view.createElement)("div", "media-item-actions");
    const save = (0, ssLandingPorts.view.createElement)("button", "media-item-action ss-anilist-save", saved ? "✓" : "+");
    save.type = "button";
    save.disabled = saved;
    save.title = saved ? "Already in Library" : "Save to Stream Shell Library";
    save.setAttribute("aria-label", save.title);
    const details = (0, ssLandingPorts.view.createElement)("button", "media-item-action", "ⓘ");
    details.type = "button"; details.title = "Show title details";
    details.setAttribute("aria-expanded", "false");
    const detailPanel = (0, ssLandingPorts.cards.streamShellAniListDetails)(media);
    detailPanel.hidden = true;
    details.addEventListener("click", () => {
        detailPanel.hidden = !detailPanel.hidden;
        details.setAttribute("aria-expanded", String(!detailPanel.hidden));
    });
    save.addEventListener("click", async () => {
        if (save.disabled) return;
        save.disabled = true;
        save.textContent = "…";
        try {
            // A details lookup enriches search's intentionally lightweight
            // response. Failed lookups must not prevent local saving.
            let enriched = media;
            try { enriched = await window.StreamShellAniList.details(media); }
            catch (error) { console.warn("AniList detail lookup unavailable, saving search data",error); }
            await window.StreamShellExternalLibrary.upsertAniList(enriched);
            void (0, ssLandingPorts.library.streamShellEnrichAniListMedia)(enriched);
            save.textContent = "✓";
            save.title = "Saved in Library";
            await (0, ssLandingPorts.library.refreshWatchlistCache)();
        } catch (error) {
            save.disabled = false;
            save.textContent = "+";
            save.title = String(error?.message || "Save failed");
            console.error("AniList save failed", error);
        }
    });
    const mangayomi = (0, ssLandingPorts.cards.streamShellMangayomiSearchButton)(media.title, media.mediaType);
    if (mangayomi) actions.appendChild(mangayomi);
    actions.append(details, save);
    row.append(cover, main, actions, detailPanel);
    return row;
}

async function renderAniListResults(entries, generation) {
    if (generation !== searchGeneration) return;
    const current = await window.StreamShellExternalLibrary.getAll();
    if (generation !== searchGeneration || mediaSearchSource?.value !== "tmdb") return;
    const ids = new Set(current.filter(i => i.source === "anilist").map(i => `${i.mediaType}:${i.anilistId}`));
    const visible = entries.filter(item => streamShellSearchMatchesType(item, "anilist"));
    streamShellSearchTypeSubtitle("anilist", `${visible.length} of ${entries.length} AniList results · metadata only`);
    if (!visible.length) {
        (0, ssLandingPorts.view.renderPanelMessage)("No AniList results for the selected types", "Select another type or try the English, Romaji or original title.",{icon:"⌕"});
        return;
    }
    const list = (0, ssLandingPorts.view.createElement)("div", "media-list");
    for (const item of visible)
        list.appendChild(streamShellAniListResultCard(item,ids.has(`${item.mediaType}:${item.anilistId}`),generation));
    (0, ssLandingPorts.view.replaceMediaPanelBody)(list);
}
