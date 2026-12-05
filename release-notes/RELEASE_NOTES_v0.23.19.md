# Stream Shell 0.23.19

- Startup checks and provider self-test reports now belong to the Self Test domain. Both dashboard diagnostics views belong to Health.
- The Home transition still starts the self-test after window claims and continues while the self-test runs. Provider reports can still create an initial snapshot.
- Health leaves the largest Background dependency cycle, which now contains 13 domains.

Apply this patch over 0.23.18 and reload the extension.
