# Stream Shell 0.23.21

- Compact skips stale focus reconciliation after a newer focus event arrives during a browser or storage read.
- Wide sends a blur update to the last provider it notified when newer focus events are coalesced.
- Regression tests cover delayed reads, coalesced notifications and current focus dispatch.

Apply this patch over 0.23.20 and reload the extension.
