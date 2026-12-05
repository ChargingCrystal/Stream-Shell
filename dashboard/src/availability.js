/*
 * ============================================================
 * AVAILABILITY INDICATORS
 * ============================================================
 */

function ensureAvailabilityIndicators() {
    document
        .querySelectorAll(
            ".provider-card[data-provider]"
        )
        .forEach(
            button => {
                if (
                    button.querySelector(
                        ".provider-availability"
                    )
                ) {
                    return;
                }


                const indicator =
                    document.createElement(
                        "span"
                    );


                indicator.className =
                    "provider-availability";


                indicator.setAttribute(
                    "aria-hidden",
                    "true"
                );


                button.appendChild(
                    indicator
                );
            }
        );
}


function setAvailabilityIndicator(
    indicator,
    state
) {
    indicator.replaceChildren();


    indicator.className =
        `provider-availability visible ${state}`;


    indicator.appendChild(
        (0, ssDashboardPorts.presentation.createAvailabilityIcon)(
            state
        )
    );
}


function clearAvailabilityIndicators() {
    ensureAvailabilityIndicators();


    document
        .querySelectorAll(
            ".provider-card[data-provider]"
        )
        .forEach(
            button => {
                const indicator =
                    button.querySelector(
                        ".provider-availability"
                    );


                indicator.replaceChildren();


                indicator.className =
                    "provider-availability";


                button.title =
                    (0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(button.dataset.provider) ||
                    "";
            }
        );
}


function renderAvailabilityIndicators() {
    ensureAvailabilityIndicators();


    if (
        !selectedMedia
    ) {
        clearAvailabilityIndicators();

        return;
    }


    const dashboard =
        selectedAvailability
            ?.dashboard;


    document
        .querySelectorAll(
            ".provider-card[data-provider]"
        )
        .forEach(
            button => {
                const provider =
                    button.dataset.provider;


                const indicator =
                    button.querySelector(
                        ".provider-availability"
                    );


                // No media-catalog availability exists for basic custom URLs.
                if (!ssDashboardPorts.shared.isStreamShellBuiltinProvider(provider)) {
                    indicator.replaceChildren();
                    indicator.className = "provider-availability";
                    button.title = `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider) || provider} · Basic website`;
                    return;
                }

                const status =
                    dashboard?.[
                        provider
                    ];


                if (
                    !status
                ) {
                    setAvailabilityIndicator(
                        indicator,
                        "unknown"
                    );


                    button.title =
                        `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider)} · Availability unknown`;


                    return;
                }


                if (
                    status.state ===
                    "available"
                ) {
                    setAvailabilityIndicator(
                        indicator,
                        "available"
                    );


                    button.title =
                        `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider)} · ${selectedMedia.title} available`;


                    return;
                }


                if (
                    status.state ===
                    "extra"
                ) {
                    setAvailabilityIndicator(
                        indicator,
                        "extra"
                    );


                    button.title =
                        `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider)} · ${selectedMedia.title} requires purchase, rental or add-on`;


                    return;
                }


                setAvailabilityIndicator(
                    indicator,
                    "unavailable"
                );


                button.title =
                    `${(0, ssDashboardPorts.providerIdentity.getDashboardProviderName)(provider)} · ${selectedMedia.title} not listed`;
            }
        );
}


