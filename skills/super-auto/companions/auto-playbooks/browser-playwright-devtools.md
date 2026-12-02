# Playbook: `browser-playwright-devtools`
1. Generate a clean Playwright baseline via `super-auto-scaffold --type playwright-smoke --name <site>`.
2. Choose engine cleanly: **Playwright CLI / webapp-testing** for repeatable regression tests, **Browser-Use / Agent Browser** for autonomous dynamic web tasks, **Chrome DevTools MCP** (`engines/chrome-devtools/INDEX.md`) for live network, cookies, heap snapshots & LCP tracing.
3. Prefer accessibility snapshots (`getByRole`) over brittle CSS hashes. Never automate CAPTCHA/bot-wall bypasses.
