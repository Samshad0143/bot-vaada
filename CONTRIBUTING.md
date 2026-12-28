# Contributing

Found a case BotVaada gets wrong? That is the most valuable contribution.

- **Failure reports:** open an issue with the bot reply (redacted — no
  customer names/numbers), the approved facts, and what should have flagged.
- **Trap chats:** new Hinglish traps welcome, especially real customer
  phrasing per vertical. Keep data invented/redacted.
- **Rules:** deterministic only — no LLM calls, no network in `core.js`.
  Every rule change needs a test case in `tests/test_gate.mjs`.
- Run `node tests/test_gate.mjs` before sending a PR; gate must stay green:
  ≥90% caught, ≤10% false flags.

By Sam. MIT.
