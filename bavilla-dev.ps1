# OpenClaw Bavilla Dev Script
# Run this to start the gateway in development mode using tsx (bypasses build issues)

Write-Host "🦞 Iniciando OpenClaw en modo Desarrollo (Bavilla Mode)..." -ForegroundColor Cyan

# Use tsx watch to automatically restart when changes are saved
pnpm exec tsx watch src/index.ts gateway --allow-unconfigured --verbose
