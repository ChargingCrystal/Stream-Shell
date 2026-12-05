# Stream Shell 0.23.14

- The Flight Recorder validates and queues performance incidents for local storage. The Titlebar module owns the optional native forwarding.
- The worker keeps up to 240 incidents locally, including when the native host is unavailable. The native payload and browser sender rules remain compatible.
- Telemetry is out of the largest Background dependency cycle, which now contains 15 domains.

Apply this patch over 0.23.13 and reload the extension.
