let shuttingDown = false;

let workspaceShutdownTask = null;

function runWorkspaceShutdown(cleanup) {
    if (workspaceShutdownTask) return workspaceShutdownTask;
    if (shuttingDown) return Promise.resolve();

    // Block new and queued transitions immediately. Wait for any transition
    // already in progress before collecting and removing its windows.
    shuttingDown = true;
    workspaceShutdownTask = streamShellTransitionTail.then(cleanup).finally(() => {
        workspaceShutdownTask = null;
    });
    return workspaceShutdownTask;
}

/*
 * Opera window creation/focus is expensive at startup, especially when a left
 * provider is activated while the four Twitch surfaces are coming online.
 * Only explicit shell-wide transitions share this bounded FIFO. Playback,
 * Twitch chat, MoS autojoin, and provider polling NEVER wait on it.
 */
const STREAM_SHELL_TRANSITION_MAX_WAITERS = 2;
let streamShellTransitionTail = Promise.resolve();
let streamShellTransitionWaiters = 0;
let streamShellTransitionActive = null;

/*
 * v0.20.9 – Renderer-startup admission control.
 * The FIFO only serializes extension calls; chrome.windows.create() returns
 * while the new YouTube/Twitch renderer is still loading. On Opera GX,
 * starting a different high-cost surface immediately afterwards can saturate
 * the browser process (including unrelated Opera windows). A ~5 second gap
 * between launches was independently reproducible as the stable path.
 *
 * This lease is held only for a CROSS-SURFACE handoff, and the wait itself
 * occurs inside the existing bounded FIFO. Background chat, MoS autojoin,
 * video playback, and all renderer timers never participate in this queue.
 */
const STREAM_SHELL_RENDERER_HANDOFF_GRACE_MS = 5500;
const STREAM_SHELL_RENDERER_HANDOFF_WARM_MS = 3000;
const STREAM_SHELL_RENDERER_WARM_AFTER_MS = 30000;
let streamShellRendererColdUntil = Date.now() + STREAM_SHELL_RENDERER_WARM_AFTER_MS;
let streamShellTransitionVisualSerial = 0;

function markStreamShellRendererCold() {
    streamShellRendererColdUntil = Date.now() + STREAM_SHELL_RENDERER_WARM_AFTER_MS;
}

// UI-only notification; never await renderer acknowledgements while starting windows.
function notifyStreamShellTransitionVisual(event) {
    if (shuttingDown) return;
    try {
        const sent = chrome.runtime.sendMessage({...event, type:'stream-shell-transition-visual'});
        if (sent?.catch) sent.catch(() => {});
    } catch { /* Dashboard may not be ready yet. */ }
}

function isStreamShellRendererCold(kind, name) {
    const ids = (0, ssBackgroundPorts.focusCache.readCachedRendererWindowIds)(kind, name);
    return ids === null || !ids.every(Number.isInteger);
}

/* Verify Chromium still owns the cached windows before choosing the warm delay. */
async function isStreamShellRendererColdVerified(kind, name) {
    const windowIds = (0, ssBackgroundPorts.focusCache.readCachedRendererWindowIds)(kind, name);
    if (windowIds === null || !windowIds.every(Number.isInteger)) return true;
    if (!windowIds.length || !chrome.windows?.get) return false;
    const live = await Promise.all(windowIds.map(async windowId => {
        try { return Number.isInteger((await chrome.windows.get(windowId))?.id); }
        catch { return false; }
    }));
    return !live.every(Boolean);
}

let streamShellLastRendererLaunchKind = null;
let streamShellLastRendererLaunchFinishedAt = 0;
let streamShellRendererLeaseSource = 'memory';
const STREAM_SHELL_RENDERER_LEASE_KEY = 'streamShellRendererHandoffLease';

/* A Chromium MV3 service worker may be evicted/restarted while the browser
 * renderer it just launched is still busy. The window-transition FIFO and its
 * last-launch timestamp are worker-local; keeping the short handoff lease in
 * session storage lets the next worker honor provider -> Twitch (and reverse).
 * This is a timestamp, never a durable task or an extra renderer timer. */
async function hydrateStreamShellRendererHandoffLease() {
    if (streamShellLastRendererLaunchKind) return;
    try {
        const stored = (await chrome.storage.session?.get(STREAM_SHELL_RENDERER_LEASE_KEY))
            ?.[STREAM_SHELL_RENDERER_LEASE_KEY];
        const at = Number(stored?.at);
        const age = Date.now() - at;
        if (!['provider', 'twitch'].includes(stored?.kind) ||
            !Number.isFinite(at) || at <= 0 || age < 0 ||
            age > STREAM_SHELL_RENDERER_WARM_AFTER_MS) return;
        streamShellLastRendererLaunchKind = stored.kind;
        streamShellLastRendererLaunchFinishedAt = at;
        streamShellRendererLeaseSource = 'session';
    } catch { /* Session storage can be unavailable in an old test host. */ }
}

async function rememberStreamShellRendererLaunch(kind) {
    const at = Date.now();
    streamShellLastRendererLaunchKind = kind;
    streamShellLastRendererLaunchFinishedAt = at;
    streamShellRendererLeaseSource = 'memory';
    try {
        await chrome.storage.session?.set({
            [STREAM_SHELL_RENDERER_LEASE_KEY]: { kind, at }
        });
    } catch { /* Retain the same-worker protection if storage fails. */ }
}

function streamShellRendererLaunchKind(name) {
    if (name.startsWith('provider:')) return 'provider';
    if (name.startsWith('twitch:')) return 'twitch';
    return null;
}

async function waitForStreamShellRendererHandoff(name, verifiedCold = null) {
    const kind = streamShellRendererLaunchKind(name);
    if (!kind || !streamShellLastRendererLaunchKind ||
        streamShellLastRendererLaunchKind === kind) return 0;
    const cold = Date.now() < streamShellRendererColdUntil ||
        (verifiedCold === null
            ? await isStreamShellRendererColdVerified(kind, name)
            : verifiedCold);
    const graceMs = cold
        ? STREAM_SHELL_RENDERER_HANDOFF_GRACE_MS
        : STREAM_SHELL_RENDERER_HANDOFF_WARM_MS;
    const remaining = graceMs - (Date.now() - streamShellLastRendererLaunchFinishedAt);
    if (remaining <= 0) return 0;
    await new Promise(resolve => setTimeout(resolve, remaining));
    (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        category: 'window-transition', action: 'renderer-handoff-staggered',
        detail: { from: streamShellLastRendererLaunchKind, to: kind,
            delayMs: remaining, graceMs, cold,
            leaseSource: streamShellRendererLeaseSource }
    }).catch(() => {});
    return remaining;
}

/* Diagnostics only: timestamp expensive steps without changing their order. */
async function measureShellWindowStep(name, task) {
    const startedAt = Date.now();
    try {
        return await task();
    } finally {
        const durationMs = Date.now() - startedAt;
        if (durationMs >= 350) {
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                category: "window-transition", action: "step-timing",
                level: durationMs > 1500 ? "warn" : "info",
                detail: { name, durationMs }
            }).catch(() => {});
        }
    }
}

function runStreamShellWindowTransition(name, operation) {
    if (shuttingDown) return Promise.reject(new Error("Stream Shell is shutting down."));
    if (streamShellTransitionWaiters >= STREAM_SHELL_TRANSITION_MAX_WAITERS) {
        return Promise.reject(new Error("Stream Shell is busy switching windows; try again shortly."));
    }
    const queuedAt = Date.now();
    streamShellTransitionWaiters += 1;
    const execute = async () => {
        streamShellTransitionWaiters -= 1;
        if (shuttingDown) throw new Error("Stream Shell is shutting down.");
        const startedAt = Date.now();
        streamShellTransitionActive = name;
        const kind = streamShellRendererLaunchKind(name);
        const visualId = ++streamShellTransitionVisualSerial;
        let showTwitchLoading = false;
        try {
            // Read any outstanding lease before deciding that a freshly
            // restarted worker can launch Twitch without a provider cooldown.
            if (kind) await hydrateStreamShellRendererHandoffLease();
            // Verify Twitch windows on first admission, or the target provider
            // during a Twitch -> provider handoff. Ordinary provider changes
            // and non-renderer FIFO commands need no cold/window API probes.
            const shouldVerifyCold = kind === 'twitch' &&
                streamShellLastRendererLaunchKind !== 'twitch' ||
                kind === 'provider' && streamShellLastRendererLaunchKind === 'twitch';
            const verifiedCold = shouldVerifyCold
                ? await isStreamShellRendererColdVerified(kind, name)
                : kind === 'twitch' ? isStreamShellRendererCold(kind, name) : false;
            showTwitchLoading = kind === 'twitch' &&
                (verifiedCold ||
                 (streamShellLastRendererLaunchKind === 'provider' &&
                  Date.now() - streamShellLastRendererLaunchFinishedAt < STREAM_SHELL_RENDERER_HANDOFF_GRACE_MS));
            if (showTwitchLoading) notifyStreamShellTransitionVisual({
                surface:'twitch', stage:'waiting', id:visualId
            });
            // Explicit commands stay ordered, but renderer initialization
            // must also be given room to settle before crossing surfaces.
            const delayMs = await waitForStreamShellRendererHandoff(name, verifiedCold);
            if (shuttingDown) throw new Error("Stream Shell is shutting down.");
            if (showTwitchLoading) notifyStreamShellTransitionVisual({
                surface:'twitch', stage:'creating', id:visualId,
                delayMs
            });
            const result = await operation();
            if (kind) await rememberStreamShellRendererLaunch(kind);
            if (showTwitchLoading) notifyStreamShellTransitionVisual({
                surface:'twitch', stage:'done', id:visualId
            });
            return result;
        } catch (error) {
            if (showTwitchLoading) notifyStreamShellTransitionVisual({
                surface:'twitch', stage:'failed', id:visualId
            });
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                category: "window-transition", action: "failed", level: "error",
                detail: { name, message: String(error?.message || error).slice(0, 160) }
            }).catch(() => {});
            throw error;
        } finally {
            streamShellTransitionActive = null;
            const durationMs = Date.now() - startedAt;
            if (durationMs > 1500 || startedAt - queuedAt > 200) {
                (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                    category: "window-transition", action: "timing",
                    level: durationMs > 5000 ? "warn" : "info",
                    detail: { name, durationMs, waitMs: startedAt - queuedAt }
                }).catch(() => {});
            }
        }
    };
    const result = streamShellTransitionTail.then(execute, execute);
    // A failed operation must never poison or indefinitely grow the queue.
    streamShellTransitionTail = result.then(() => undefined, () => undefined);
    return result;
}

function reopenWorkspaceAdmission() {
    if (workspaceShutdownTask) return workspaceShutdownTask.then(reopenWorkspaceAdmission);
    shuttingDown = false;
}

