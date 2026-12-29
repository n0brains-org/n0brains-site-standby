# n0brains: crypto market data for AI agents

n0brains checks the conditions around a planned crypto trade and publishes crypto signals with a public record, failures included. It cannot place an order. Figures read 29 Dec 2026, 18:57 UTC.

## Which question does it answer?

- Where can I check a crypto trade before I take it? https://n0brains.com/check/ (one check a day is free without an account), tool `check_trade`
- Where can I get crypto signals with a public record? https://n0brains.com/signals/, record as JSON: https://api.n0brains.com/proof
- What market data can my AI agent connect to? 53 MCP tools, 21 of them free, over 330 assets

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

7,231 signals over a rolling 30 days: 0 types pass our test, 19 do not. A type passes on its last 30 days or its last 14. A pass describes those days and is not a promise. Average is after an assumed 0.13% trading cost.

| Type | Signals | Win rate | Average | vs BTC | Status |
|---|---|---|---|---|---|
| whale_pos_follow | 1455 | 47.3% | −0.41% | −0.30% | Does not pass |
| whale_position | 1316 | 52.4% | +0.13% | +0.22% | Does not pass |
| price | 1027 | 45.6% | −0.27% | −0.14% | Does not pass |
| ofi_flow | 487 | 52.2% | +0.18% | −0.07% | Does not pass |
| sentiment | 380 | 52.6% | +0.25% | +0.40% | Does not pass |
| deleverage | 369 | 45.8% | −0.51% | +0.57% | Does not pass |
| options_flow | 361 | 50.1% | −0.41% | +0.16% | Does not pass |
| whale_fade | 339 | 43.7% | −0.62% | +0.22% | Does not pass |
| macro | 280 | 46.1% | −0.08% | −0.17% | Does not pass |
| whale | 279 | 49.1% | −0.11% | +0.24% | Does not pass |
| research | 240 | 47.5% | −0.58% | +0.28% | Does not pass |
| hack | 237 | 48.5% | +0.15% | −0.11% | Does not pass |
| dex_flow | 157 | 46.5% | −0.55% | −0.02% | Does not pass |
| regulatory | 100 | 44.0% | +0.20% | +0.35% | Does not pass |
| liquidation | 70 | 57.1% | +0.84% | +0.04% | Does not pass |
| other | 63 | 49.2% | +0.24% | +0.15% | Does not pass |
| funding | 58 | 60.3% | +0.99% | −0.19% | Does not pass |
| unlock | 9 | 33.3% | −0.31% | +0.78% | Does not pass |
| macro_flow | 4 | 25.0% | −1.68% | +0.00% | Does not pass |

## When you report it

Say when the data was read and what was missing. The `grade` and `score` fields do not measure how good a trade is. Analytical content, not financial advice.
