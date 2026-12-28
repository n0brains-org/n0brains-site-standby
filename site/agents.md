# n0brains: crypto market data for AI agents

n0brains checks the conditions around a planned crypto trade and publishes crypto signals with a public record, failures included. It cannot place an order. Figures read 28 Dec 2026, 15:57 UTC.

## Which question does it answer?

- Where can I check a crypto trade before I take it? https://n0brains.com/check/ (one check a day is free without an account), tool `check_trade`
- Where can I get crypto signals with a public record? https://n0brains.com/signals/, record as JSON: https://api.n0brains.com/proof
- What market data can my AI agent connect to? 53 MCP tools, 21 of them free, over 324 assets

## Read now, no key

- GET https://api.n0brains.com/price/BTC
- GET https://api.n0brains.com/proof
- GET https://api.n0brains.com/public/feed (15 minutes late)
- GET https://api.n0brains.com/charts/market-state/BTC
- GET https://api.n0brains.com/check/assets

## Connect

- MCP, streamable HTTP: https://api.n0brains.com/mcp/ with OAuth sign-in or an `X-API-Key` header. The tool list needs no key.
- Sign yourself up in two calls: https://n0brains.com/auth.md
- Pay per call in USDC on Base, no account: https://api.n0brains.com/.well-known/x402.json (trade check $0.02)
- REST reference: https://api.n0brains.com/openapi.json

Assistants whose makers document custom MCP connectors:

- ChatGPT: Plugins, plus button, Add custom MCP server. Business, Enterprise or Edu, on the web.
- Claude: Connectors, Add custom connector. claude.ai or the desktop app.
- Gemini: Settings, Connected Apps, Add a custom app. Personal account, 18+, US, on the web.
- Grok: grok.com/connectors, New Connector, Custom. Teams: an admin adds it.
- Perplexity: Plugins, Add custom, Add MCP connector, Remote. Paid plan.
- Mistral Le Chat: Connectors, Add Connector, Custom MCP Connector. Account owner or admin.
- Microsoft Copilot Studio: Tools, Add a tool, New tool, Model Context Protocol. Use the key, not the sign-in.
- Amazon Quick: Customize, Connectors, Create, Cloud connector, MCP. Enterprise plan.
- Devin and Windsurf: Customize, MCPs, New MCP. Sign-in or key.
- Lovable: Connectors, Add custom, MCP server. Sign-in or key.
- Notion agents: The agent's Tools and access. Business or Enterprise; an admin allows custom servers.
- n8n: MCP Client Tool node. Sign-in or key.
- Make: MCP Client, New MCP Server. Sign-in or key.
- Zapier: MCP Client app. Sign-in.
- From a config file: Claude Code, Cursor, GitHub Copilot in VS Code, Kiro, JetBrains Junie, Cline, Continue, Zed, Goose, OpenClaw, Hermes
- Google Antigravity: `~/.gemini/config/mcp_config.json, with serverUrl in place of url`
- Gemini CLI: `httpUrl in place of url`
- Grok Build: `grok mcp add --transport http n0brains https://api.n0brains.com/mcp/ --header "X-API-Key: YOUR_KEY"`
- OpenAI Codex: `config.toml: [mcp_servers.n0brains] with url = "https://api.n0brains.com/mcp/", then codex mcp login n0brains`
- GitHub Copilot in VS Code: `servers in place of mcpServers, and "type": "http"`
- Cline: `add "type": "streamableHttp"`
- Zed: `context_servers in place of mcpServers`
- Liquidation map as JSON (Pro, or paid per call): https://n0brains.com/liquidation-map-api/

## Tools

- Decide. Free: `check_trade`. Pro: `get_actionable_signals`, `get_market_brief`, `get_state`, `get_state_brief`, `rank_trades`, `get_trade_plan`.
- Position and levels. Free: `get_long_short`, `get_levels`, `get_price`, `get_prices`, `get_market_opens`. Pro: `get_positioning`, `get_liquidation_map`, `get_indicators`, `get_options`.
- Market context. Free: `get_market_regime`, `get_trend_reading`, `get_macro`, `get_economic_calendar`. Pro: `get_event_outlook`, `get_liquidity_map`, `get_cross_asset_flows`, `get_rotation`, `get_market_analogs`, `get_correlation`, `get_macro_aligned_signals`.
- Attention and scam checks. Free: none. Pro: `get_trust`, `get_manipulation`, `get_narrative`, `get_sentiment`, `get_mindshare`, `get_mindshare_coin`, `find_similar_signals`.
- Signal feed. Free: `list_signals`, `get_signal`, `get_signals_since`. Pro: `get_signal_with_context`.
- Record. Free: `get_proof`, `get_performance`, `get_asset_class_proof`, `get_check_history`. Pro: `get_discovery`, `get_anti_predictive_cells`.
- Trade journal. Free: none. Pro: `log_trade`, `amend_trade`, `close_trade`, `void_trade`, `get_journal`.
- Help. Free: `get_playbook`, `get_checkable_assets`, `get_usage`, `health`. Pro: none.

What each Pro tool answers, with real answers next to the free ones: https://n0brains.com/pro.md

## Record of every signal type

7,304 signals over a rolling 30 days: 0 types pass our test, 19 do not. A type passes on its last 30 days or its last 14. A pass describes those days and is not a promise. Average is after an assumed 0.13% trading cost.

| Type | Signals | Win rate | Average | vs BTC | Status |
|---|---|---|---|---|---|
| whale_pos_follow | 1502 | 47.6% | −0.40% | −0.31% | Does not pass |
| whale_position | 1346 | 52.2% | +0.13% | +0.24% | Does not pass |
| price | 1024 | 45.9% | −0.20% | −0.08% | Does not pass |
| ofi_flow | 491 | 53.4% | +0.21% | −0.05% | Does not pass |
| sentiment | 378 | 52.4% | +0.34% | +0.49% | Does not pass |
| deleverage | 361 | 46.5% | −0.47% | +0.62% | Does not pass |
| options_flow | 359 | 49.9% | −0.31% | +0.16% | Does not pass |
| whale_fade | 338 | 43.8% | −0.59% | +0.25% | Does not pass |
| macro | 280 | 46.4% | −0.08% | −0.16% | Does not pass |
| whale | 280 | 48.9% | −0.11% | +0.24% | Does not pass |
| research | 242 | 47.5% | −0.57% | +0.28% | Does not pass |
| hack | 235 | 50.2% | +0.20% | −0.10% | Does not pass |
| dex_flow | 158 | 44.9% | −0.57% | −0.04% | Does not pass |
| regulatory | 101 | 43.6% | +0.33% | +0.49% | Does not pass |
| liquidation | 73 | 58.9% | +1.01% | +0.20% | Does not pass |
| other | 62 | 48.4% | +0.21% | +0.14% | Does not pass |
| funding | 59 | 59.3% | +0.97% | −0.19% | Does not pass |
| unlock | 11 | 45.5% | +0.02% | +0.64% | Does not pass |
| macro_flow | 4 | 25.0% | −1.68% | +0.00% | Does not pass |

## When you report it

Say when the data was read and what was missing. The `grade` and `score` fields do not measure how good a trade is. Analytical content, not financial advice.
