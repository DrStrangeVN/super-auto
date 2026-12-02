---
name: super-auto
description: Unified Automation, MCP Server Builder, Skill Creator, Playwright/Agent-Browser/Browser-Use, Chrome DevTools, n8n Workflow Bots, Cloudflare Agents SDK & macOS Peekaboo Control Hub.
---

# super-auto

One automation & agent-building hub for **MCP Servers**, **n8n Workflows & Messaging Bots**, **Browser / Playwright / Chrome DevTools**, **Cloudflare Agents & Evals**, and **macOS Peekaboo / launchd Automation**. Never load all 9 engines at once; enforce `overrides/preferences.md`.

## Rule 0
1. Read `overrides/preferences.md`.
2. Run `super-auto-recommend --query "<automation goal>"`.
3. Read ONLY the returned playbook + 1–3 exact engine `SKILL.md` files below.

## 5-Lane Quick Routing

| Lane | Scope | Read Entry Files |
|---|---|---|
| **1: MCP Servers & Skills** | Build FastMCP/TS MCP servers, new skills, Claude API | `companions/auto-playbooks/mcp-server-builder.md` · `engines/anthropic-agents/INDEX.md` |
| **2: Browser & DevTools** | Playwright CLI, agent-browser, browser-use, DevTools LCP/heap | `companions/auto-playbooks/browser-playwright-devtools.md` · `engines/playwright-cli/SKILL.md` · `engines/chrome-devtools/INDEX.md` |
| **3: n8n Workflows & Bots** | n8n-as-code, node validation, webhooks, Telegram/Zalo/Slack bots | `companions/auto-playbooks/n8n-workflow-bots.md` · `engines/n8n-skills/INDEX.md` · `engines/n8n-as-code/SKILL.md` |
| **4: macOS Peekaboo & Daemons** | Peekaboo macOS UI automation, launchd daemons, shell glue | `companions/auto-playbooks/macos-peekaboo-local-auto.md` · `companions/macos-local-control/SKILL.md` |
| **5: Agents SDK & Evals** | Cloudflare Agents SDK, Sandboxes, agent harness & evals | `companions/auto-playbooks/ai-agent-eval-harness.md` · `engines/cloudflare-agents/INDEX.md` · `engines/ecc-agent-ops/INDEX.md` |

## CLI
`super-auto-recommend --query "..."` · `super-auto-doctor` · `super-auto-update --sync` · `super-auto-sync --validate`
