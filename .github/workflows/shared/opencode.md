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
        - opencode.ai
    execution:
      step-name: Execute OpenCode CLI
      command-name: bash
      args:
        - -c
        - >-
          OPENCODE_CONFIG_CONTENT='{"agents":{"build":{"steps":'"$GH_AW_MAX_TURNS"'}}}'
          YARN_HTTP_PROXY="$HTTP_PROXY"
          YARN_HTTPS_PROXY="$HTTPS_PROXY"
          yarn opencode run --standalone --format json --agent build --print-logs --model "$OPENCODE_MODEL" "$@" </dev/null
        - '-' # forward args from the compiled workflow to "$@"
      model-env-var: OPENCODE_MODEL
      mcp-config-env-var: OPENCODE_CONFIG
      write-timestamp: true
      env:
        NODE_USE_ENV_PROXY: '1'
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
          websearch: { provider: "tinyfish" },
          policies: [
            { action: "mcp.use", resource: "*", effect: "deny" },
            ...Object.keys(gateway).map(resource => ({ action: "mcp.use", resource, effect: "allow" })),
            { action: "tool.use", resource: "question:*", effect: "deny" },
          ],
        }));
    log-parser: |
      function parseLog(logContent) {
        const result = require("./parse_opencode_log.cjs").parseOpenCodeLog(logContent);
        const { logEntries, mcpFailures } = result;
        if (!logEntries.some(({ type }) => type === "session.init"))
          core.setFailed("OpenCode produced no session events");
        if (logEntries.some(({ type }) => type === "session.error"))
          core.setFailed("OpenCode execution failed");
        if (mcpFailures.length)
          core.setFailed(`MCP failures: ${mcpFailures.join(", ")}`);
        return result;
      }
---

<!-- Adapted from github/gh-aw shared/opencode.md at 399a445fe2d8926c616b54b1b82a16b5b2be4445 for native OpenCode free models. -->
