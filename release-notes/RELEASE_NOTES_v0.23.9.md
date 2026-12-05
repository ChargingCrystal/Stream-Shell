# Stream Shell 0.23.9

Landing and Dashboard now own their in-flight window creation state. Shutdown clears tracking through the window module ports. A late completion cannot clear a newer request.

Apply this patch over 0.23.8 and reload the extension.
