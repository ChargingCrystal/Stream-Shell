    function clampProviderSeekTarget(seconds, duration) {
        if (!Number.isFinite(duration) || duration <= 0) return Math.max(0, seconds);

        // Leave an end margin when a finite media duration is known.
        return Math.max(0, Math.min(seconds, duration - 0.25));
    }
