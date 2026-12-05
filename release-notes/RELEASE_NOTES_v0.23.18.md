# Stream Shell 0.23.18

- Titlebar owns the native Twitch window claim, cluster raise and panel fullscreen commands, including message formatting and handshake checks.
- Twitch retains claim identity, acknowledgement handling and retry timing. Legacy Split Lab keeps its original claim payload.
- Regression checks cover an unavailable or unready helper, missing acknowledgements, send failures and reconnect.

Apply this patch over 0.23.17 and reload the extension.
