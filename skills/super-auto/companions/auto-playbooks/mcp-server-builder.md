# Playbook: `mcp-server-builder`
1. Use `super-auto-scaffold --type mcp-ts --name <tool>` to scaffold the TypeScript MCP server (or Python `FastMCP` via `uv`).
2. Read `engines/anthropic-agents/skills/mcp-builder/SKILL.md` for tool schema design, concise Zod/Pydantic descriptions, and non-crashing error payloads.
3. Read `engines/anthropic-agents/skills/skill-creator/SKILL.md` when bundling reusable agent skills + eval tests.
4. Smoke test stdio transport + tool invocation before registering into `.mcp.json` or Antigravity config.
