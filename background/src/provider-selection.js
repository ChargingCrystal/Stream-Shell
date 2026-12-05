function switchProvider(providerName) {
    if (providerName === "mangayomi") {
        return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)("native:mangayomi", () => (0, ssBackgroundPorts.mangayomi.showMangayomi)());
    }
    return (0, ssBackgroundPorts.providers.switchBrowserProvider)(providerName);
}
