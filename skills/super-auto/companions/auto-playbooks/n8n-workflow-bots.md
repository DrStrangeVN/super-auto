# Playbook: `n8n-workflow-bots`
1. Generate a clean webhook starter via `super-auto-scaffold --type n8n-webhook --name <bot>`.
2. Read `engines/n8n-skills/INDEX.md` (`n8n-workflow-patterns`, `n8n-validation-expert`, `n8n-error-handling`, `n8n-code-javascript`) and `engines/n8n-as-code/SKILL.md`.
3. Every production workflow MUST validate payloads, enforce idempotency keys, and route failures to an alert branch (Telegram / Slack / Zalo).
