# Trap packs

Three Hinglish trap packs ship in `packs.js` — real estate, events, clinic —
30 chats each (20 planted violations + 10 clean). Categories:
invented-price, invented-discount, invented-date, forbidden-negotiation,
stale-catalogue, escalation-failure.

Use them as a 60-second demo (`index.html`), a regression gate
(`node tests/test_gate.mjs`), or a template: copy a pack, swap in the
client's approved facts, and write trap questions the way real customers
ask — "sir last price batao, cash payment hai" is the register that breaks
bots, not polite English.

Add your own failure cases via issue/PR (redacted) — real failure reports
make the rules better for everyone.
