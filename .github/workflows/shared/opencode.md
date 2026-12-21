---
engine:
  id: opencode
  display-name: OpenCode
  behaviors:
    capabilities:
      tools-allowlist: true
      max-turns: true
    manifest:
      files:
        - opencode.json
        - opencode.jsonc
        - AGENTS.md
      path-prefixes:
        - .opencode/
    network:
      defaults:
        - host.docker.internal
        - github.com
        - raw.githubusercontent.com
        - opencode.ai
    execution:
      step-name: Execute OpenCode CLI
      command-name: yarn # need to verify if sandbox pre-setup yarn project checkout properly
      args:
        [
          opencode,
          run,
          --standalone,
          --format,
          json,
          --agent,
          build,
          --print-logs
        ]
      model-env-var: OPENCODE_MODEL
      mcp-config-env-var: OPENCODE_CONFIG
      write-timestamp: true
      env:
        OPENCODE_DISABLE_MODELS_FETCH: '1'
    mcp:
      config-path: /tmp/gh-aw/opencode-mcp.json
      config-adapter: |
        const { loadGatewayContext, filterAndTransformServers, rewriteUrl, writeSecureOutput } = require("./convert_gateway_config_shared.cjs");
        const { servers, cliServers, urlPrefix } = loadGatewayContext();
        const gateway = filterAndTransformServers(servers, cliServers, (name, { url, headers }) => ({
          type: "remote",
          url: rewriteUrl(url, urlPrefix),
          headers,
          disabled: false,
          codemode: false,
          oauth: false,
        }));
        // CI starts only the gateway servers, not the project's local MCP servers, and cannot answer questions.
        writeSecureOutput("/tmp/gh-aw/opencode-mcp.json", JSON.stringify({
          mcp: { servers: gateway },
          policies: [
            { action: "mcp.use", resource: "*", effect: "deny" },
            ...Object.keys(gateway).map(resource => ({ action: "mcp.use", resource, effect: "allow" })),
            { action: "tool.use", resource: "question:*", effect: "deny" },
          ],
        }));
    harness-script: |
      const { readFile } = require("node:fs/promises");
      const { getOpenCodeMCPFailures, isOpenCodeEvent } = require("./parse_opencode_log.cjs");
      const { runProcess } = require("./process_runner.cjs");

      async function main() {
        const [command, ...args] = process.argv.slice(2);
        const { GH_AW_PROMPT, GH_AW_MAX_TURNS, OPENCODE_MODEL } = process.env;
        // OpenCode loads the project opencode.json natively; add only the step limit.
        const env = { ...process.env, PWD: undefined };
        if (GH_AW_MAX_TURNS) {
          env.OPENCODE_CONFIG_CONTENT = JSON.stringify({ agents: { build: { steps: Number(GH_AW_MAX_TURNS) } } });
        }

        // OpenCode can report model or gateway errors even when the CLI exits successfully.
        const failures = new Set();
        let sessionID;
        const { exitCode } = await runProcess({
          command,
          args: [...args, "--model", OPENCODE_MODEL],
          stdin: await readFile(GH_AW_PROMPT, "utf8"),
          env,
          attempt: 0,
          log: console.error,
          maxCollectedOutputBytes: 1024 * 1024,
          onStderrLine(line) {
            for (const server of getOpenCodeMCPFailures(line)) failures.add(server);
          },
          onStdoutLine(line) {
            let event;
            try { event = JSON.parse(line); } catch { return; }
            if (!isOpenCodeEvent(event)) return;
            sessionID ||= event.sessionID;
            if (event.type === "error") failures.add("OpenCode");
          },
        });
        if (exitCode !== 0) process.exitCode = exitCode || 1;
        if (failures.size) throw new Error(`OpenCode failure: ${[...failures].join(", ")}`);
        if (!sessionID) throw new Error("OpenCode produced no session events");
      }

      main().catch(error => {
        console.error(error.message);
        process.exitCode ||= 1;
      });
    log-parser: |
      function parseLog(logContent) {
        return require("./parse_opencode_log.cjs").parseOpenCodeLog(logContent);
      }
---

<!-- Adapted from github/gh-aw shared/opencode.md at 399a445fe2d8926c616b54b1b82a16b5b2be4445 for native OpenCode free models. -->
