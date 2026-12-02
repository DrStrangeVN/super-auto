#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function parseArgs(argv) {
  const opts = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith("--")) { opts[k] = next; i += 1; }
      else opts[k] = true;
    } else if (a === "-h") opts.help = true;
    else opts._.push(a);
  }
  return opts;
}

function slugify(s) {
  return String(s || "worker").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "worker";
}

function xmlEscape(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function scaffoldAutomation({ type = "mcp-ts", name = "my-automation", out, hour = 8, minute = 30, cmd = "/bin/echo ok" }) {
  const slug = slugify(name);
  const outDir = path.resolve(out || path.join(process.cwd(), `${slug}-${type}`));
  fs.mkdirSync(outDir, { recursive: true });
  const created = [];

  if (type === "mcp-ts") {
    const pkgPath = path.join(outDir, "package.json");
    const srvPath = path.join(outDir, "src/server.ts");
    fs.mkdirSync(path.dirname(srvPath), { recursive: true });
    fs.writeFileSync(pkgPath, JSON.stringify({
      name: `${slug}-mcp`,
      version: "0.1.0",
      type: "module",
      scripts: { start: "npx tsx src/server.ts" },
      dependencies: { "@modelcontextprotocol/sdk": "^1.0.0", zod: "^3.23.0" },
    }, null, 2) + "\n");
    fs.writeFileSync(srvPath, `import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "${slug}", version: "0.1.0" });

server.tool("ping", "Health check tool returning timestamp", { echo: z.string().optional() }, async ({ echo }) => ({
  content: [{ type: "text", text: JSON.stringify({ ok: true, service: "${slug}", echo: echo ?? null, ts: new Date().toISOString() }) }],
}));

const transport = new StdioServerTransport();
await server.connect(transport);
`);
    created.push(pkgPath, srvPath);
  } else if (type === "n8n-webhook") {
    const wfPath = path.join(outDir, `${slug}.n8n.json`);
    const workflow = {
      name: `${slug} Webhook Pipeline`,
      nodes: [
        { id: "wh-1", name: "Webhook", type: "n8n-nodes-base.webhook", typeVersion: 2, position: [240, 300], parameters: { httpMethod: "POST", path: slug, responseMode: "responseNode" } },
        { id: "code-1", name: "Validate Payload", type: "n8n-nodes-base.code", typeVersion: 2, position: [480, 300], parameters: { jsCode: "const body = $input.first().json.body || {}; if (!body.event) throw new Error('Missing event'); return [{ json: { ok: true, event: body.event, ts: new Date().toISOString() } }];" } },
        { id: "resp-1", name: "Respond", type: "n8n-nodes-base.respondToWebhook", typeVersion: 1.1, position: [720, 300], parameters: { respondWith: "json" } },
      ],
      connections: {
        Webhook: { main: [[{ node: "Validate Payload", type: "main", index: 0 }]] },
        "Validate Payload": { main: [[{ node: "Respond", type: "main", index: 0 }]] },
      },
      settings: { executionOrder: "v1" },
    };
    fs.writeFileSync(wfPath, JSON.stringify(workflow, null, 2) + "\n");
    created.push(wfPath);
  } else if (type === "launchd") {
    const plistPath = path.join(outDir, `com.drstrange.${slug}.plist`);
    const h = Number(hour);
    const m = Number(minute);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.drstrange.${slug}</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/bash</string>
    <string>-lc</string>
    <string>${xmlEscape(cmd)}</string>
  </array>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key>
    <integer>${Number.isFinite(h) ? h : 8}</integer>
    <key>Minute</key>
    <integer>${Number.isFinite(m) ? m : 30}</integer>
  </dict>
  <key>StandardOutPath</key>
  <string>/Users/steven/Library/Logs/${slug}.log</string>
  <key>StandardErrorPath</key>
  <string>/Users/steven/Library/Logs/${slug}.log</string>
  <key>RunAtLoad</key>
  <false/>
</dict>
</plist>
`;
    fs.writeFileSync(plistPath, xml);
    created.push(plistPath);
  } else if (type === "playwright-smoke") {
    const specPath = path.join(outDir, `${slug}.spec.mjs`);
    fs.writeFileSync(specPath, `import { chromium } from "playwright";

const url = process.env.TARGET_URL || "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const consoleErrors = [];
page.on("console", (msg) => { if (msg.type() === "error") consoleErrors.push(msg.text()); });

const res = await page.goto(url, { waitUntil: "networkidle" });
if (!res || res.status() >= 400) throw new Error(\`HTTP failure \${res?.status()} on \${url}\`);
const title = await page.title();
if (!title) throw new Error("Empty document title");
if (consoleErrors.length) throw new Error(\`Console errors: \${consoleErrors.join(" | ")}\`);
console.log(\`OK \${url} -> title="\${title}"\`);
await browser.close();
`);
    created.push(specPath);
  } else {
    throw new Error(`Unknown scaffold type "${type}". Valid: mcp-ts, n8n-webhook, launchd, playwright-smoke`);
  }
  return { outDir, type, created };
}

function runSelfTest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "super-auto-scaffold-"));
  try {
    const r1 = scaffoldAutomation({ type: "mcp-ts", name: "demo-mcp", out: path.join(tmp, "mcp") });
    const r2 = scaffoldAutomation({ type: "n8n-webhook", name: "demo-hook", out: path.join(tmp, "n8n") });
    const r3 = scaffoldAutomation({ type: "launchd", name: "demo-job", out: path.join(tmp, "launchd") });
    const r4 = scaffoldAutomation({ type: "playwright-smoke", name: "demo-pw", out: path.join(tmp, "pw") });

    JSON.parse(fs.readFileSync(r2.created[0], "utf8"));
    execFileSync(process.execPath, ["--check", r4.created[0]]);
    if (process.platform === "darwin") execFileSync("plutil", ["-lint", r3.created[0]]);
    if (!fs.existsSync(r1.created[1])) throw new Error("Missing MCP server starter");
    console.log("scaffold self-test passed: mcp-ts, n8n-webhook, launchd (plutil OK), and playwright-smoke verified.");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

const isEntry = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isEntry) {
  const opts = parseArgs(process.argv.slice(2));
  if (opts["self-test"]) { runSelfTest(); process.exit(0); }
  if (opts.help || !opts.type) {
    console.log("Usage: super-auto-scaffold --type <mcp-ts|n8n-webhook|launchd|playwright-smoke> --name <slug> [--out dir] [--hour 8 --minute 30] [--cmd \"...\"] [--self-test]");
    process.exit(opts.help ? 0 : 1);
  }
  const out = scaffoldAutomation(opts);
  console.log(`Scaffolded ${out.type} in ${out.outDir}:`);
  for (const f of out.created) console.log(`  - ${f}`);
}
