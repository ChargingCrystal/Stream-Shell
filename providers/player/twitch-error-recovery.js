/* Bounded recovery for explicit player errors in verified managed Twitch slots. */
(() => {
    function createStreamShellTwitchErrorRecovery() {
        const key = 'streamShellPlayerErrorRecoveryV1';
        let channel = '', state = null, firstErrorAt = 0, stableAt = 0, lastTime = null, startedAt = Date.now(), stopped = false;
        const diagnostics = {error:null,attempt:0,lastAction:null,lastActionAt:null,storageAvailable:true};
        function save() {
            try {sessionStorage.setItem(key,JSON.stringify(state));return true;}
            catch {diagnostics.storageAvailable=false;return false;}
        }
        function tick() {
            if(stopped)return;
            const now=Date.now();
            const match=location.pathname.match(/^\/([a-zA-Z0-9_]+)\/?$/);
            if(!match || /^(directory|downloads|drops|friends|inventory|jobs|login|messages|payments|search|settings|signup|subscriptions|turbo|videos|wallet|p)$/i.test(match[1]))return;
            const next='https://www.twitch.tv/'+match[1].toLowerCase();
            if(next!==channel){
                channel=next;firstErrorAt=0;stableAt=0;lastTime=null;startedAt=now;
                try {state=JSON.parse(sessionStorage.getItem(key)||'null');}catch{state=null;}
                if(!state || state.channel!==channel || !Number.isFinite(state.last) || !Number.isInteger(state.attempt))state={channel,attempt:0,last:0};
                diagnostics.attempt=state.attempt;diagnostics.lastAction=state.action || null;diagnostics.lastActionAt=state.last || null;
            }
            if(now-startedAt<30000 || navigator.onLine===false)return;
            const player=document.querySelector('[data-a-target="video-player"],.video-player');
            if(!player)return;
            const overlay=player.querySelector('[data-a-target="player-overlay-content-gate"],[data-a-target="player-error-message"],.player-error-message,[data-test-selector="content-overlay-gate"]');
            const text=overlay?.getClientRects().length ? (overlay.textContent||'').replace(/\s+/g,' ').trim() : '';
            // Do not treat access gates, an offline channel, ads or ordinary buffering as errors.
            const excluded=/offline|stream (?:has )?ended|nicht live|stream wurde beendet|sign in|log in|anmelden|subscribers.only|nur für abonnenten|age.verif|alter.*bestät|suspended|gesperrt|not available in your region|region.*nicht verfügbar/i.test(text);
            const explicit=!excluded && /(?:error\s*(?:code)?|fehler\s*(?:code)?)\s*[:#(]?\s*\d{3,5}|(?:network|playback|decod\w*|wiedergabe|netzwerk).*(?:error|fehler|problem)|(?:video|stream|content).*(?:could not|cannot|unable|failed|konnte nicht|kann nicht)|something went wrong|etwas ist schiefgelaufen/i.test(text);
            const video=player.querySelector('video');
            const mediaError=!excluded && !video?.ended && [2,3,4].includes(video?.error?.code);
            if(!explicit && !mediaError){
                firstErrorAt=0;diagnostics.error=null;
                const progressing=video && !video.paused && !video.ended && video.readyState>=2 && Number.isFinite(video.currentTime) && lastTime!==null && video.currentTime>lastTime;
                lastTime=video?.currentTime ?? null;
                if(progressing){if(!stableAt)stableAt=now;if(now-stableAt>=60000 && state.attempt){state={channel,attempt:0,last:0};save();diagnostics.attempt=0;}}
                else stableAt=0;
                return;
            }
            stableAt=0;lastTime=null;diagnostics.error=text.slice(0,240)||'MediaError '+video.error.code;
            if(!firstErrorAt){firstErrorAt=now;return;}
            if(now-firstErrorAt<20000 || now-state.last<60000)return;
            if(state.attempt>=3){if(now-state.last<900000)return;state.attempt=0;}
            const retry=overlay && Array.from(overlay.querySelectorAll('button')).find(button=>!button.disabled && button.getClientRects().length && /^(?:reload(?: player)?|retry|try again|neu laden|erneut versuchen|player neu laden|erneut laden)$/i.test((button.textContent||'').trim()));
            const action=state.attempt===0 && retry ? 'player-retry' : state.attempt<2 ? 'reload' : 'reopen-channel';
            state.attempt=action==='player-retry'?1:action==='reload'?2:3;state.last=now;state.action=action;
            diagnostics.attempt=state.attempt;diagnostics.lastAction=action;diagnostics.lastActionAt=now;
            // Persist BEFORE navigation; without a surviving budget, do not create reload loops.
            if(!save())return;
            if(action==='player-retry')retry.click();
            else if(action==='reload')location.reload();
            else location.assign(channel);
        }
        return {tick,dispose(){stopped=true;},getDiagnostics:()=>({...diagnostics})};
    }

    window.__streamShellTwitchErrorRecovery = Object.freeze({ create: createStreamShellTwitchErrorRecovery });
})();
