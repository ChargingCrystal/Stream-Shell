# shared ownership

Pure reusable normalization/model helpers and shared UI controls. Do not import background, Dashboard, Landing or player state here. The same source may execute in multiple contexts. Keep data normalization deterministic and preserve existing schema compatibility.

Provider registry defines built-in/custom providers and accent overrides; resume-utils handles progress rules; youtube-blocklist-core defines filter normalization/detection/precedence. form-controls.js/css owns common select/number presentation. Tests: shared/tests. If a bundled shared source changes, rebuild all five bundles.
