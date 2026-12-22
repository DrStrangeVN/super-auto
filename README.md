# super-auto

Unified AI Agents, MCP Servers, CLI-Anything Harnesses, n8n Workflow Bots, Playwright/Chrome DevTools Browser Automation, and macOS Peekaboo/`launchd` Control Hub (`10` upstream engines, `5` playbooks, `13` archetypes).

## Quick Install & Verify
```bash
bash scripts/install.sh
super-auto-recommend --query "build MCP server hoặc workflow n8n"
super-auto-scaffold --type mcp-ts --name my-mcp-server --out ./my-mcp-server
super-auto-doctor
```

## CLI Commands
| Command | Purpose |
|---|---|
| `super-auto-recommend --query "..."` | Pick the exact automation playbook & engine `SKILL.md` paths (`13` archetypes) |
| `super-auto-scaffold --type ... --name ... --out ...` | Generate starter files (`mcp-ts`, `n8n-webhook`, `launchd`, `playwright-smoke`) |
| `super-auto-doctor` | Validate manifests, playbooks, scripts & `~/.local/bin` / agent symlinks |
| `super-auto-update --sync` | Fast-forward vendored upstream skill engines & update `engines.lock.json` |
| `super-auto-sync --validate` | Run CI integrity checks across catalog, lockfile, and scripts |

## Upstream Engines (`10`)
`anthropic-agents`, `n8n-skills`, `n8n-as-code`, `chrome-devtools`, `playwright-cli`, `agent-browser`, `browser-use`, `cloudflare-agents`, `ecc-agent-ops`, `cli-anything` (`HKUDS/CLI-Anything`, Apache-2.0).
