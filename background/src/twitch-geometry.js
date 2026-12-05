const TWITCH_WORKSPACE_V2_CAPTION_OVERLAP = 20;

function getTwitchWorkspaceV2Rects() {
    const leftWidth = Math.floor(ssBackgroundPorts.display.RIGHT.width / 2);
    const rightWidth = ssBackgroundPorts.display.RIGHT.width - leftWidth;
    const topHeight = Math.floor(ssBackgroundPorts.display.RIGHT.height / 2);
    const bottomHeight = ssBackgroundPorts.display.RIGHT.height - topHeight;
    const overlap = Math.min(TWITCH_WORKSPACE_V2_CAPTION_OVERLAP, Math.max(0, topHeight - 1));
    const upperHeight = topHeight + overlap;
    const lowerTop = ssBackgroundPorts.display.RIGHT.top + topHeight - overlap;
    const lowerHeight = bottomHeight + overlap;

    return {
        a: { left: ssBackgroundPorts.display.RIGHT.left, top: ssBackgroundPorts.display.RIGHT.top, width: leftWidth, height: upperHeight },
        b: { left: ssBackgroundPorts.display.RIGHT.left + leftWidth, top: ssBackgroundPorts.display.RIGHT.top, width: rightWidth, height: upperHeight },
        c: { left: ssBackgroundPorts.display.RIGHT.left, top: lowerTop, width: leftWidth, height: lowerHeight },
        d: { left: ssBackgroundPorts.display.RIGHT.left + leftWidth, top: lowerTop, width: rightWidth, height: lowerHeight }
    };
}

