# Stream Shell 0.23.8

The provider-window module owns its in-flight creation map. Shutdown clears it through a dedicated port. A pre-reset request that finishes late cannot clear tracking for a newer request.

Apply this patch over 0.23.7 and reload the extension.
