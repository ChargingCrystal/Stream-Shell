# Stream Shell 0.23.10

The workspace owns writes to the shutdown flag. Shutdown and popup reopen call dedicated lifecycle operations. Other modules can still read the live flag.

Apply this patch over 0.23.9 and reload the extension.
