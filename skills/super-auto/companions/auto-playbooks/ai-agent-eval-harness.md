# Playbook: `ai-agent-eval-harness`
1. Read `engines/cloudflare-agents/INDEX.md` (`agents-sdk`, `sandbox-stable`, `gateway-workers`) and `engines/ecc-agent-ops/INDEX.md` (`agent-eval`, `agent-harness-construction`, `agent-introspection-debugging`).
2. Keep tool loops bounded with max-turn budgets and deterministic fixture grading before altering prompts or tool descriptions.
3. Combine with `super-sec` (`agent-supply-chain-audit`, `prompt-injection`) before granting external write/execute permissions.
