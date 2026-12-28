# n0brains Pro: what it adds

$39.99 a month, cancel any time. 32 tools on top of the free ones, signals without the 15 minute wait, unlimited trade checks. It reads the market and cannot place an order. Page for people: https://n0brains.com/pro/

## The same question on Pro and on Free

Real answers, shortened, read 23 Dec 2026, 00:37 to 00:55 UTC. They show what comes back, not what to trade.

| Question | Pro | Free | Tool |
|---|---|---|---|
| Who is crowded on BTC? | Sellers led the last two hours by 24%. Within 1% of the price, $5.2M waits to sell against $2.7M to buy. Funding is ordinary. All together: leaning bearish. | The long and short ratio | `get_positioning` |
| Is the UNI token safe to touch? | It can be sold and has no sell tax. New tokens can be minted, and the creator and owner wallets hold 26%. | No answer | `get_trust` |
| What followed days like today? | Of the 12 most similar days, BTC was higher five days later after 8. The middle result was +0.8%. Small sample, not a forecast. | No answer | `get_market_analogs` |
| Which coin is suddenly being talked about? | AVAX went from 0.3% to 2.0% of all mentions, the last six hours against the six before. | No answer | `get_mindshare` |
| Is money entering crypto? | Stablecoin supply shrank by $1.4B in seven days, while net buying was $136M in 24 hours. | Risk-on or risk-off only | `get_liquidity_map` |
| Is there a plan for SOL? | No. The readings do not agree on a direction, so no entry, target or stop is given. | No answer | `get_trade_plan` |

## What else changes

| | Free | Pro |
|---|---|---|
| Signals | 15 minutes late, limited detail | The moment they are made, with every source named |
| Trade checks | 3 a day | Unlimited |
| Requests | 60 a minute | 600 a minute |
| Liquidation maps | No, from 29 December 2026 | Every coin, up to 180 days back, 2,000 calls a day |
| Support and resistance | From 29 December 2026: BTC and ETH | Every coin |
| Push to your own system | No | WebSocket and webhooks |
| Trade journal | No | Yes, measured with real prices |
| Support | Community | Email |

## Every Pro tool

One call is the price from a wallet (x402, USDC on Base) without an account.

### Decide

- Is there a signal worth looking at now? `get_actionable_signals` (GET /signals): Signals that pass the engine's own test, with no 15 minute wait. One call: $0.01.
- What do I need to know this morning? `get_market_brief`: Risk mood, liquidity, big events in the next 72 hours and what the engine reads, in one call. One call: Pro only.
- How does this coin stand right now? `get_state` (GET /state/{coin}): Price, direction of the readings, nearest levels, liquidation target and economic mood together. One call: Pro only.
- Can you explain that in plain words? `get_state_brief` (GET /state/{coin}/brief): A written summary of the coin you can quote. One call: Pro only.
- Which of these coins has the clearer setup? `rank_trades` (GET /rank): Plans for several coins side by side. One call: $0.03.
- What would a plan for this coin look like? `get_trade_plan` (GET /plan/{coin}): Direction, entry, target, stop and warnings. When the readings disagree it says so and gives no plan. One call: $0.02.

### Position and levels

- Who is crowded, and on which side? `get_positioning` (GET /positioning/{coin}): Funding, buyers against sellers, order book, open interest, options and large traders, each with its own reading. One call: $0.01.
- Where would traders be forced out? `get_liquidation_map` (GET /liqmap/{coin}): Price zones where long and short positions get liquidated, for every coin. One call: Pro only.
- What do the chart indicators say? `get_indicators` (GET /indicators/{coin}): RSI, MACD, moving averages, Stochastic and Fibonacci levels, daily and weekly. One call: Pro only.
- What are options traders afraid of? `get_options` (GET /options/{coin}): Implied volatility, the price of downside cover and put to call ratio, for BTC and ETH. One call: Pro only.

### Market context

- What is coming, and what did it do last time? `get_event_outlook` (GET /event-outlook): Scheduled releases and earnings, with the measured market reaction to earlier ones where enough were recorded. One call: $0.005.
- Is money entering or leaving? `get_liquidity_map` (GET /liquidity): Central bank liquidity, stablecoin supply, open interest, liquidations and net buying. One call: $0.005.
- Is money going to crypto or elsewhere? `get_cross_asset_flows` (GET /flows): Crypto against stocks, metals and indices, plus what funds report. One call: $0.005.
- Are altcoins gaining on Bitcoin? `get_rotation` (GET /rotation): How many altcoins beat BTC this week, and which lead. One call: $0.005.
- When did the market last look like this? `get_market_analogs` (GET /analogs): The most similar past days and what stocks and BTC did after them. One call: $0.01.
- Is this coin just following Bitcoin? `get_correlation` (GET /correlation/{coin}): How closely it moves with BTC and ETH, and which coins it moves with. One call: $0.005.
- Which signals agree with the economy? `get_macro_aligned_signals`: Only the signals that point the same way as the economic reading. One call: Pro only.

### Attention and scam checks

- Is this token a scam? `get_trust` (GET /trust/{coin}): Contract check: can it be sold, can more be minted, who holds it, sell tax. Without a readable contract it gives no score. One call: Pro only.
- Is somebody pumping this coin? `get_manipulation` (GET /manipulation/{coin}): Signs of a coordinated pump, fake engagement and forced liquidations. One call: Pro only.
- Is the story growing or fading? `get_narrative` (GET /narrative/{coin}): Signal strength over 1, 4 and 24 hours. One call: Pro only.
- What is the mood on this coin? `get_sentiment` (GET /sentiment/{coin}): Which way our selected sources lean, and whether they are talking more. One call: Pro only.
- Which coins are getting attention? `get_mindshare` (GET /mindshare): Each coin's share of mentions, and whether it is rising. One call: Pro only.
- Is this coin getting attention? `get_mindshare_coin` (GET /mindshare/{coin}): Its share, rank and change. One call: Pro only.
- Have we seen this before? `find_similar_signals` (GET /signals/similar): Past signals closest in meaning to your question. One call: Pro only.

### Signal feed

- What surrounds this signal? `get_signal_with_context`: The signal, nearby price levels and the economic reading in one answer. One call: Pro only.

### Record

- Which signal combinations are being tested? `get_discovery` (GET /discovery): Combinations measured against later prices, with the ones that failed. One call: $0.02.
- Which signals should I ignore? `get_anti_predictive_cells`: Signal types that have been wrong too often to trust. One call: Pro only.

### Trade journal

- Can it remember my trade? `log_trade`: Saves your entry with the market conditions at that moment. One call: Pro only.
- I moved my stop. Can it note that? `amend_trade`: Changes stop, target, size or reason of an open trade. One call: Pro only.
- How did that trade go? `close_trade`: Result, worst point and best point, measured from real prices. One call: Pro only.
- I logged that by mistake. `void_trade`: Takes the trade out of your figures. One call: Pro only.
- How am I doing? `get_journal`: Open trades with current result, and closed trades with theirs. One call: Pro only.

## Pro or free?

Pro fits someone who checks more than three trades a day, wants to see crowding before joining it, runs an agent that has to react by itself, or buys small tokens and wants the contract looked at. Free is enough for a check now and then, prices, levels, market mood and the public record.

## For an agent

- A Pro tool on a free key: MCP error -32001. A Pro address: HTTP 403, code FEATURE_REQUIRES_PRO.
- A person buys the subscription at https://n0brains.com/pro/. The key stays the same.
- Without a person: pay per call, https://api.n0brains.com/.well-known/x402.json

Some signal types lose, and the public record shows which: https://n0brains.com/proof/. Analytical content, not financial advice.
