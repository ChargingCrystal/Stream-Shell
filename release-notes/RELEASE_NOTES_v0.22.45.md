# Stream Shell 0.22.45

- Added task-local maintenance plans for YouTube filters and media Library/search.
- Plans derive ownership, direct API consumers and generated outputs from existing contracts, with human-readable and JSON output.
- Added check:filters and check:library commands for focused architecture, generated-output parity and regression checks. Library checks cover Wide and Compact.
- Invalid task names and empty test selections fail explicitly; live-provider checks remain documented separately.
- Updated agent guidance with short task entrypoints. No runtime behavior, UI, storage or native helper changes.

Installation: overwrite the existing extension files and reload. No additional native helper installation is needed if the 0.22.42 helper update is already installed.
