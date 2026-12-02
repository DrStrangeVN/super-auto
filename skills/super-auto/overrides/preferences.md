# super-auto Automation Constitution & Preferences

1. **Deterministic & Idempotent Runs:** retry transient network/browser timeouts cleanly with backoff; never run unguarded infinite loops or overwrite live user data without backups.
2. **Browser / macOS Safety:** prefer Playwright CLI / `agent-browser` / Chrome DevTools MCP for web flows; use Peekaboo (`peekaboo` CLI) or AppleScript/JXA strictly on explicit UI targets.
3. **Never Bypass Captchas / Anti-Bot Gates:** report blocks honestly instead of automating circumvention.
4. **MCP & Agent Harness Quality:** keep tool schemas concise with explicit error messages, validate inputs, and test every MCP tool or n8n workflow with an isolated dry-run before scheduling.
5. **Cross-Hub Routing:** Web/Backend API code → `super-dev` · Security & Auth checks → `super-sec` · Social scraping → `super-crawl` · Marketing/CRM strategy → `super-ceo`.
