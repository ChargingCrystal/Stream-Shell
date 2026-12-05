# Stream Shell 0.23.27

- Safe Mode exit and runtime repair use the same Windowed Player settings operation.
- Recovery honors the active display profile override and hydrates adapter settings in the same read.
- Failed or superseded reads preserve the current state. Regression coverage checks display precedence, adapter hydration and delayed storage responses.

Apply this patch over 0.23.26 and reload the extension.
