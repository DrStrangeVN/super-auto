---
name: super-auto
description: Unified Automation, MCP Server Builder, Skill Creator, Playwright/Agent-Browser/Browser-Use, Chrome DevTools, n8n Workflow Bots, Cloudflare Agents SDK & macOS Peekaboo Control Hub.
---

# super-auto

One automation & agent-building hub for **MCP Servers & Skills**, **Browser / Playwright / Chrome DevTools**, **n8n Workflows & Messaging Bots**, **macOS Peekaboo & launchd Daemons**, and **Cloudflare Agents & Evals** (`10` upstream engines, `5` playbooks, `13` archetypes). Never load all engines at once; always enforce `overrides/preferences.md`.

## Rule 0 — Always Route & Scaffold First
1. Read `overrides/preferences.md`.
2. Run `super-auto-recommend --query "<automation goal>"` to get the exact playbook, primary engine `SKILL.md` paths, and CLI flags (`13` archetypes covered).
3. When bootstrapping a new MCP server, n8n webhook workflow, macOS `launchd` plist, or Playwright verification harness, run `super-auto-scaffold --type <mcp-ts|n8n-webhook|launchd|playwright-smoke> --name <kebab-name> --out <dir>` instead of boilerplate typing.
4. Read ONLY the returned playbook + 1–3 exact engine `SKILL.md` files below.

## 5-Lane Quick Routing

| Lane | Scope | Read Entry Files |
|---|---|---|
| **1: MCP Servers, CLI-Anything & Skills** | TypeScript/FastMCP stdio+HTTP tools, wrap GUI apps into agent-native CLIs (`cli-anything`), skill evals, Claude API | `companions/auto-playbooks/mcp-server-builder.md` · `engines/anthropic-agents/INDEX.md` · `engines/cli-anything/INDEX.md` |
| **2: Browser & DevTools** | Playwright CLI, agent-browser, browser-use, DevTools LCP/heap/network | `companions/auto-playbooks/browser-playwright-devtools.md` · `engines/playwright-cli/SKILL.md` · `engines/chrome-devtools/INDEX.md` |
| **3: n8n Workflows & Bots** | n8n-as-code, node schemas, webhooks, Telegram/Zalo/Slack bots | `companions/auto-playbooks/n8n-workflow-bots.md` · `engines/n8n-skills/INDEX.md` · `engines/n8n-as-code/SKILL.md` |
| **4: macOS Peekaboo & Daemons** | Peekaboo GUI control, `launchd` plists (`~/Library/LaunchAgents`), shell glue | `companions/auto-playbooks/macos-peekaboo-local-auto.md` · `companions/macos-local-control/SKILL.md` |
| **5: Agents SDK & Evals** | Cloudflare Agents SDK, Durable Objects, Sandboxes, agent evals | `companions/auto-playbooks/ai-agent-eval-harness.md` · `engines/cloudflare-agents/INDEX.md` · `engines/ecc-agent-ops/INDEX.md` |

## CLI
- `super-auto-recommend --query "<goal>"` — match top automation archetype (`13` archetypes, `--json` supported)
- `super-auto-scaffold --type mcp-ts|n8n-webhook|launchd|playwright-smoke --name <name> [--out <dir>]` — generate runnable starter project/files
- `super-auto-doctor` — validate manifests, playbooks, self-tests & all symlinks
- `super-auto-update --sync` — fast-forward upstream engines & re-sync lockfile
- `super-auto-sync --validate` — verify catalog, symlinks, scripts & upstream lockfile
