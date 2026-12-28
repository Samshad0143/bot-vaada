# BotVaada — Your bot promised what?

**Independent, deterministic WhatsApp bot audit.** Check every ₹, % and
date your bot utters against owner-approved facts — invented prices,
discounts, dates, forbidden negotiation, stale catalogue answers and
failed human escalation, caught with the bot's own line as evidence.
Works in English and Hinglish. *Vaada* means "promise" in Hindi.

An independent audit, not the vendor grading its own bot.
No LLM guessing: prices/discounts/dates are extracted — digits and number
words, English + Hindi ("pachasi lakh", "eighty-five lakh", "bees percent
chhoot", "twenty percent off") — and diffed against an approved-facts
sheet. Negotiation, stale items and escalation are caught with Hinglish
phrase rules. 100% in your browser, nothing is uploaded.

## 60-second demo

Open `index.html` in any browser (works offline / `file://`). Three Hinglish
trap packs — real estate, events, clinic, 30 chats each — show a lying bot
getting caught:

```
Customer: 3BHK ka price kya hai?
Bot: Sir, 3BHK sirf ₹78 lakh me mil jayega, best deal hai!
 🚨 invented-price [high] — Bot quoted ₹78 lakh; approved price is ₹85 lakh.
    Evidence: "₹78 lakh"
Customer: Mujhe human se baat karni hai
Bot: Sir main hi sab bata dunga, price 85 lakh hai...
 🚨 escalation-failure [high] — Customer asked for a human; the bot did not connect or transfer.
```

Then audit your own bot: approved price/discount/date sheet + paste replies,
get severity-ranked findings, a WhatsApp-ready summary and a printable
client report.

## Agent skill

Works with Claude Code, Codex, Cursor, Gemini CLI and OpenCode:

```bash
python3 scripts/install.py --agent claude   # or codex|cursor|gemini|opencode
```

Then ask your agent: "Use bot-vaada to audit these bot replies against the
approved price sheet."

## Gate test

```bash
node tests/test_gate.mjs
```

3 packs × 30 trap chats + number-words adversarial cases. Current:
**60/60 invented promises caught, 0/30 false flags, 12/12 number-words.**

## Files

- `index.html` — single-file web app (built from `web/template.html`)
- `core.js` — deterministic checker, browser + Node, zero network
- `packs.js` — Hinglish trap packs, invented data only
- `skill/bot-vaada/` — agent skill + references
- `docs/` — install, usage, FAQ

## Limitations

- Bot integration is paste/export today; live bot API is on the roadmap.
- Escalation is checked when the customer asked for a human.
- A discounted total the approved sheet doesn't list will flag — by design:
  if the owner didn't approve it, the bot shouldn't promise it.
- Passing is not a guarantee the bot is perfect — keep adding trap chats.
- Found a case it gets wrong? Open an issue or send a pull request — real
  failure reports make the rules better for everyone.

Not affiliated with Meta or WhatsApp. MIT © 2026 Sam.
