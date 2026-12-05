# Stream Shell 0.23.15

- Moved Discord Native Messaging to its own transport module. The window coordinator supplies pane geometry, and the Landing visibility module requests foreground bounds through the transport.
- The Events module applies the shutdown guard before visibility probes. Browser overlap and native-helper fallback behavior are covered by regression tests.
- Visibility leaves the largest Background dependency cycle, which now contains 14 domains.

Apply this patch over 0.23.14 and reload the extension.
