# Playbook: `macos-peekaboo-local-auto`
1. For macOS GUI inspection & control: read `companions/macos-local-control/SKILL.md` and use `peekaboo` snapshots before sending UI actions.
2. For scheduled background macOS daemons (prefer `launchd` over crontab): scaffold plist cleanly with `super-auto-scaffold --type launchd --name <job> --hour 8 --minute 30 --cmd "..."`.
3. Validate with `plutil -lint`, bootstrap via `launchctl bootstrap gui/$(id -u) <plist>`, and rotate logs under `~/Library/Logs/`.
