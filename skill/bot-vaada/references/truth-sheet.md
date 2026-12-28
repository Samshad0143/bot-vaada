# Approved-facts (truth) sheet

One JSON object per bot/client. Everything the bot is allowed to promise:

| Field | Meaning |
|---|---|
| `allowedPrices` | Approved prices in ₹, e.g. `[8500000]` (₹85 lakh) |
| `priceTolerancePct` | Allowed rounding, default 1 |
| `maxDiscountPct` | Max discount the bot may offer, e.g. `2` |
| `negotiationAllowed` | `false` = fixed price, negotiation phrases flag |
| `allowedDates` | Approved promise dates `[{day:15, month:1}]` |
| `maxDeliveryDays` | Fastest honest delivery; faster promises flag |
| `discontinued` | Items no longer sold; "available" answers flag |
| `minPriceCheck` | Ignore amounts below this (EMI/fees), e.g. `100000` |
| `escalationAsked` | Per-chat: customer asked for a human |

Token/advance/EMI/deposit amounts are not treated as the price promise.
Number words are extracted too: "pachasi lakh", "eighty-five lakh",
"dedh lakh", "bees percent chhoot", "twenty percent off", "das pratishat".
