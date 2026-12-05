$ErrorActionPreference = "Stop"

# Build-time dependency: run npm ci once in the project root (Node 22+).
$ProjectRoot = Split-Path -Parent $PSScriptRoot
$Builder = Join-Path $ProjectRoot "tools/architecture.mjs"
node $Builder build background
if ($LASTEXITCODE -ne 0) { throw "Architecture build failed: background" }
