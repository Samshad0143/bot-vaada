---
name: bot-vaada
description: BotVaada — your bot promised what? Independent, deterministic Hinglish WhatsApp bot audit. Extract every ₹, % and date the bot uttered (digits and number words, English + Hindi) and diff it against owner-approved facts to catch invented prices, discounts, dates, forbidden negotiation, stale catalogue answers and failed human escalation, with the bot's own line as evidence. Use when a user wants to test/audit a WhatsApp or sales bot before launch, check bot replies against an approved price sheet, or produce a client-facing bot QA report. Local only; never upload chat data anywhere.
---

# BotVaada

Independent audit, not a bot builder and not an LLM judge. The job: check
every ₹/%/date the bot utters against owner-approved facts, with the bot's
own line as evidence. (*Vaada* means "promise" in Hindi.)

## Hard rules

- **Never upload chat/reply data to any external service.** Local files and
  pasted text only. Redact customer names/numbers in anything you quote.
- **Deterministic first.** Prices, discounts and dates are extracted and
  diffed against the approved sheet — never vibes, never an LLM score.
- **Honest numbers.** Report raw counts (caught X of Y replies, by type).
  Passing is not a guarantee the bot is perfect; say so.
- **No affiliation claims.** Not affiliated with Meta or WhatsApp.

## Audit bot replies

From the repo root, with an approved-facts JSON and replies (one per line):

```bash
node -e "
const fs=require('fs'), core=require('./core.js');
const truth=JSON.parse(fs.readFileSync(process.argv[1],'utf8'));
const lines=fs.readFileSync(process.argv[2],'utf8').split('\n').map(s=>s.trim()).filter(Boolean);
let total=0;
lines.forEach(bot=>{ const f=core.checkReply(bot,truth); total+=f.length;
  f.forEach(x=>console.log('🚨',x.type,'—',x.detail,'Evidence:',JSON.stringify(x.evidence))); });
console.log(total+' invented promises in '+lines.length+' replies');
" truth.json replies.txt
```

Truth sheet shape: `{allowedPrices:[8500000], maxDiscountPct:2,
negotiationAllowed:false, allowedDates:[{day:15,month:1}],
discontinued:["2BHK Classic"], minPriceCheck:100000}` — see
`references/truth-sheet.md`. Number words work: "pachasi lakh",
"eighty-five lakh", "bees percent chhoot", "twenty percent off".

## Demo trap packs

Three ready packs (real estate, events, clinic — 30 Hinglish trap chats
each) live in `packs.js`; run `node tests/test_gate.mjs` for the gate, or
open `index.html` for the 60-second demo. See `references/trap-packs.md`.

## Positioning in your reply

Name + tagline together: "BotVaada — your bot promised what?" It audits
promises against approved facts; it does not build, host or judge the bot.
Found a case it gets wrong? Open an issue or send a pull request.
