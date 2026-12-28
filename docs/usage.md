# Usage

1. **Approved-facts sheet banao** — price, max discount, approved dates,
   discontinued items. Jo owner ne approve nahi kiya, bot wo promise nahi
   kar sakta. Format: `skill/bot-vaada/references/truth-sheet.md`.
2. **Bot ke replies lao** — chat export ya copy-paste, ek reply per line.
   Customer names/numbers redact kar do; tool browser me hi chalta hai.
3. **Audit chalao** — web app me paste karo ya agent skill se. Har finding:
   type, severity, bot ki line saboot me.
4. **Report bhejo** — WhatsApp summary copy karo ya client report print/PDF.
5. **Fix karke dobara chalao** — trap packs regression gate ki tarah rakho:
   `node tests/test_gate.mjs`.

Number words samajhta hai: "pachasi lakh", "eighty-five lakh", "dedh lakh",
"bees percent chhoot", "twenty percent off", "das pratishat discount".
Token/advance/EMI amounts price promise nahi maane jate.
