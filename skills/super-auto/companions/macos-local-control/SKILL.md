---
name: macos-local-control
description: Local macOS UI automation (Peekaboo CLI), scheduled launchd daemons, clipboard/file watchers, and Telegram/Slack/Zalo webhook bridges.
---

# macOS Local Automation & Scheduled Bots (`macos-local-control`)

1. **Peekaboo macOS UI Control:** inspect open windows/menu bars (`peekaboo list`, `peekaboo capture`) before sending clicks or keystrokes; keep delays resilient to slow renders.
2. **Scheduled Jobs (`launchd` over fragile cron on macOS):** write clean `~/Library/LaunchAgents/com.drstrange.<job>.plist` with explicit `PATH` and rotated stdout/stderr logs in `~/Library/Logs/`.
3. **Bot Bridges:** pair **`super-crawl`** outputs or **`super-ceo-sprint`** schedules with lightweight webhook/polling bots in Node or Python (`uv run`) sending daily digests to Telegram/Zalo/Slack.
