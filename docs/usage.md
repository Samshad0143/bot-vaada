# Usage

1. **Build the approved-facts sheet** — price, max discount, approved
   dates, discontinued items. Anything the owner did not approve, the bot
   must not promise. Format: `skill/bot-vaada/references/truth-sheet.md`.
2. **Get the bot's replies** — chat export or copy-paste, one reply per
   line. Redact customer names/numbers; the tool runs entirely in your
   browser.
3. **Run the audit** — paste into the web app or use the agent skill.
   Every finding: type, severity, and the bot's own line as evidence.
4. **Send the report** — copy the WhatsApp summary or print/PDF the
   client report.
5. **Fix and re-run** — keep the trap packs as a regression gate:
   `node tests/test_gate.mjs`.

Number words are understood, in English and Hindi: "pachasi lakh",
"eighty-five lakh", "dedh lakh", "bees percent chhoot",
"twenty percent off", "das pratishat discount".
Token/advance/EMI amounts are not treated as the price promise.
