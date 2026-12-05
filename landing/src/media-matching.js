// Conservative, non-destructive joins. TMDB + AniList IDs are kept intact:
// only a same-year, same-title Anime/TV (or Anime movie/Movie) is shown once.
// Never merge manga/novels into a show, or uncertain/reused/remake titles.
function streamShellMediaTitleKey(title) {
    return String(title || "").normalize("NFKC").toLocaleLowerCase("en")
        .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function streamShellMediaYear(item) {
    const year = Number(item?.year || String(item?.releaseDate || "").slice(0,4));
    return Number.isInteger(year) && year >= 1900 && year <= 2100 ? year : null;
}
function streamShellMediaLinkKeys(item, type) {
    const year = streamShellMediaYear(item);
    if (!year) return [];
    const titles = [item.title, item.originalTitle, item.nativeTitle]
        .map(streamShellMediaTitleKey).filter(Boolean);
    return [...new Set(titles)].map(title => `${type}:${year}:${title}`);
}
function streamShellLinkMediaEntries(tmdbItems, externalItems) {
    const tmdbRows = tmdbItems.map(media => ({kind:"tmdb",media}));
    const nativeRows = externalItems.map(media => ({kind:"external",media}));
    const index = new Map();
    for (let i=0; i<tmdbItems.length; i++) {
        const tmdb = tmdbItems[i];
        for (const key of streamShellMediaLinkKeys(tmdb, tmdb.mediaType)) {
            if (!index.has(key)) index.set(key,new Set());
            index.get(key).add(i);
        }
    }
    const candidates = new Map();
    const usedTmdb = new Map();
    for (let i=0; i<externalItems.length; i++) {
        const external = externalItems[i];
        if (external.source !== "anilist" || external.mediaType !== "anime" ||
            !Number.isInteger(external.anilistId)) continue;
        const type = String(external.format || "").toUpperCase() === "MOVIE" ? "movie" : "tv";
        const matches = new Set();
        for (const key of streamShellMediaLinkKeys(external, type))
            for (const match of index.get(key) || []) matches.add(match);
        if (matches.size !== 1) continue; // ambiguous title: do not guess
        const match = [...matches][0];
        candidates.set(i,match);
        usedTmdb.set(match,(usedTmdb.get(match) || 0)+1);
    }
    const paired = new Set();
    for (const [externalIndex,tmdbIndex] of candidates) {
        if (usedTmdb.get(tmdbIndex) !== 1) continue;
        const external = externalItems[externalIndex];
        tmdbRows[tmdbIndex] = {kind:"linked",media:tmdbItems[tmdbIndex],anilist:external};
        paired.add(externalIndex);
    }
    return [...tmdbRows,...nativeRows.filter((_,i)=>!paired.has(i))];
}
