#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILL_ROOT = path.join(ROOT, "skills/super-auto");
const CATALOG_PATH = path.join(SKILL_ROOT, "companions/recommender/catalog.json");

function normalize(str) {
  return String(str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9:\s/-]+/g, " ").replace(/\s+/g, " ").trim();
}

export function recommend(catalog, opts = {}) {
  const qNorm = normalize(opts.query);
  const ranked = catalog.archetypes.map((arch) => {
    let score = 0;
    const matched = [];
    for (const kw of arch.keywords || []) {
      const kwN = normalize(kw);
      const esc = kwN.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (new RegExp(`(?:^|\\s)${esc}(?:$|\\s)`).test(qNorm)) { score += kwN.includes(" ") ? 7 : 4; matched.push(kw); }
      else if (kwN.length >= 4 && qNorm.includes(kwN)) { score += 2; matched.push(kw); }
    }
    return { arch, score, matched };
  }).sort((a, b) => b.score - a.score);
  const chosen = ranked[0].score > 0 ? ranked[0] : { arch: catalog.archetypes[0], score: 0, matched: [] };
  const pb = catalog.playbooks[chosen.arch.primaryPlaybook];
  return {
    query: opts.query,
    archetype: { id: chosen.arch.id, title: chosen.arch.title, score: chosen.score, matched: chosen.matched },
    primaryPlaybook: { id: chosen.arch.primaryPlaybook, ...pb },
    readFirst: [...new Set(["overrides/preferences.md", pb.file, ...(chosen.arch.templateRefs || [])])],
    engineRefs: chosen.arch.engineRefs,
  };
}

function runSelfTest(catalog) {
  const errs = [];
  for (const [id, p] of Object.entries(catalog.playbooks)) if (!fs.existsSync(path.join(SKILL_ROOT, p.file))) errs.push(`Missing ${id}`);
  for (const a of catalog.archetypes) for (const r of [...(a.templateRefs || []), ...(a.engineRefs || [])]) if (!fs.existsSync(path.join(SKILL_ROOT, r))) errs.push(`Missing ${r}`);
  const probes = [
    { query: "build MCP server FastMCP tool schema", expect: "mcp-server-design" },
    { query: "viết SKILL.md mới với skill-creator", expect: "skill-authoring-packaging" },
    { query: "tự động bấm web với Playwright CLI và agent-browser", expect: "playwright-browser-automation" },
    { query: "chạy browser-use autonomous QA web", expect: "browser-use-autonomous-qa" },
    { query: "debug memory leak và inspect Chrome DevTools", expect: "chrome-devtools-inspection" },
    { query: "làm workflow n8n webhook gửi thông báo bot Telegram", expect: "n8n-workflow-orchestration" },
    { query: "cài n8n self host và viết n8n code node python", expect: "n8n-ai-agents-selfhost" },
    { query: "tự động hóa macOS Peekaboo UI desktop automation", expect: "macos-peekaboo-ui-control" },
    { query: "tạo launchd LaunchAgent plist chạy ngầm định kỳ trên Mac", expect: "scheduled-launchd-ops-bots" },
    { query: "build Cloudflare Agents SDK và isolated Sandbox", expect: "cloudflare-agents-sandbox" },
    { query: "chạy agent eval và debug agent harness multi agent", expect: "ai-agent-eval-harness" },
    { query: "debug cookie và tối ưu LCP web testing", expect: "webapp-testing-automation" },
    { query: "dùng CLI-Anything biến app GUI thành agent-native CLI harness", expect: "cli-anything-harness" },
  ];
  for (const p of probes) {
    const out = recommend(catalog, p);
    if (out.archetype.id !== p.expect) errs.push(`Probe "${p.query}" expected ${p.expect}, got ${out.archetype.id}`);
  }
  if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
  console.log(`Recommender self-test passed: ${Object.keys(catalog.playbooks).length} playbooks, ${catalog.archetypes.length} archetypes, ${probes.length} probes verified.`);
}

const isEntry = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isEntry) {
  const args = process.argv.slice(2);
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
  if (args.includes("--self-test")) runSelfTest(catalog);
  else if (args.includes("--list")) {
    for (const a of catalog.archetypes) console.log(`  - ${a.id.padEnd(28)} -> ${a.primaryPlaybook}`);
  } else {
    const qIdx = args.findIndex((x) => x === "--query" || x === "-q");
    const q = qIdx >= 0 ? (args[qIdx + 1] || "") : (args.find((x) => !x.startsWith("-")) || "");
    const res = recommend(catalog, { query: q });
    if (args.includes("--json")) console.log(JSON.stringify(res, null, 2));
    else {
      console.log(`=== super-auto Recommendation ===\nArchetype: ${res.archetype.title} (${res.archetype.id})\nPlaybook:  ${res.primaryPlaybook.file}`);
      for (const f of [...res.readFirst, ...res.engineRefs]) console.log(`  - ${f}`);
    }
  }
}
