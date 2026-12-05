/* Shared import validation. No channel list is bundled with Stream Shell. */
function normalizeYoutubeBlocklist(data) {
    if (!data || typeof data !== 'object' || !Array.isArray(data.channels)) throw new Error('Expected a JSON object with a channels array.');
    if (data.platform && data.platform !== 'youtube') throw new Error('This list is not for YouTube.');
    if (data.channels.length > 20000) throw new Error('Maximum 20,000 channels per list.');
    const channels = new Map();
    for (const entry of data.channels) {
        if (!entry || !/^UC[\w-]{22}$/.test(entry.channelId || '')) throw new Error('Every channel needs a valid YouTube channelId.');
        const handle = typeof entry.handle === 'string' && /^@[^\s/?#]+$/.test(entry.handle) ? entry.handle : '';
        channels.set(entry.channelId, {channelId: entry.channelId, handle, name: String(entry.name || '').slice(0, 200)});
    }
    return {schemaVersion: 1, platform: 'youtube', title: String(data.title || 'YouTube blocklist').slice(0, 200), channels: [...channels.values()]};
}

function normalizeYoutubeFilterState(stored) {
    const lists = Array.isArray(stored?.lists) ? stored.lists :
        stored?.list?.channels?.length ? [{id:'legacy', enabled:true, mode:'blur', text:'on blocklist', list:stored.list}] : [];
    const normalized = lists.map(entry => ({id:String(entry.id),enabled:entry.enabled !== false,
        mode:entry.mode === 'remove' ? 'remove' : 'blur',text:typeof entry.text === 'string' ? entry.text.slice(0,200) : 'on blocklist',list:entry.list}));
    const channels = new Map();
    for (const entry of normalized) if (entry.enabled) for (const channel of entry.list.channels) channels.set(channel.channelId,channel);
    return {enabled:stored?.enabled === true,members:{
        mode:stored?.members?.mode === 'mark' ? 'blur' : ['blur','remove'].includes(stored?.members?.mode) ? stored.members.mode : 'off',
        text:typeof stored?.members?.text === 'string' && stored.members.text.trim() ? stored.members.text.trim().slice(0,80) : 'Members only'
    },lists:normalized,list:{channels:[...channels.values()]}};
}

// Restrict membership detection to video cards and their own metadata badges.
const YOUTUBE_MEMBER_CARDS = 'ytd-rich-item-renderer,ytd-rich-grid-media,ytd-video-renderer,ytd-compact-video-renderer,ytd-grid-video-renderer,ytd-playlist-video-renderer,yt-lockup-view-model,ytd-reel-item-renderer,ytm-shorts-lockup-view-model,ytm-shorts-lockup-view-model-v2,ytd-shorts-lockup-view-model,yt-shorts-lockup-view-model,.shortsLockupViewModelHost';
function youtubeMemberCardOwner(element) {
    const card = element.closest(YOUTUBE_MEMBER_CARDS);
    return card?.closest('ytd-rich-item-renderer') || card;
}
function youtubeIsMembersOnlyCard(card) {
    if (!card.matches(YOUTUBE_MEMBER_CARDS) || youtubeMemberCardOwner(card) !== card) return false;
    const structural = '.badge-style-type-members-only,.yt-badge-shape--membership,.ytBadgeShapeMembership';
    const badges = card.querySelectorAll(structural + ',ytd-badge-supported-renderer,yt-badge-view-model,yt-badge-shape,.yt-badge-shape__text,.badge-shape-wiz__text');
    for (const badge of badges) {
        if (youtubeMemberCardOwner(badge) !== card) continue;
        if (badge.closest('ytd-comment-renderer,ytd-comment-view-model,yt-live-chat-author-badge-renderer')) continue;
        if (badge.matches(structural)) return true;
        for (const text of [badge.getAttribute('aria-label'),badge.getAttribute('title'),badge.textContent]) {
            if (/^(?:members[ -]only|members[ -]first|nur für mitglieder|exklusiv für mitglieder|zuerst für mitglieder)$/i.test((text || '').replace(/\s+/g,' ').trim())) return true;
        }
    }
    return false;
}

function youtubeResolveContentRule(channelRule, memberRule) {
    if (channelRule?.mode === 'remove') return channelRule;
    if (memberRule?.mode === 'remove') return memberRule;
    return channelRule || memberRule;
}
