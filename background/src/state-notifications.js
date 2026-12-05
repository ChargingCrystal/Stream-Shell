let shellStatePublisher = null;
let twitchLaunchPublisher = null;

function bindShellStatePublisher(publishState, publishLaunch) {
    if (shellStatePublisher || typeof publishState !== "function" || typeof publishLaunch !== "function") {
        throw new Error("The shell state publisher must be bound exactly once.");
    }
    shellStatePublisher = publishState;
    twitchLaunchPublisher = publishLaunch;
}

async function broadcastState() {
    if (shellStatePublisher) await shellStatePublisher();
}

async function broadcastTwitchWorkspaceV2LaunchState(record) {
    if (twitchLaunchPublisher) await twitchLaunchPublisher(record);
}
