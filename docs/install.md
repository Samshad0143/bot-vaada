# Install

**Web (primary):** open `index.html` in any browser, or use the hosted
GitHub Pages version. Works offline, nothing uploaded.

**Agent skill** (Claude Code, Codex, Cursor, Gemini CLI, OpenCode):

```bash
git clone https://github.com/Samshad0143/bot-vaada.git
cd bot-vaada
python3 scripts/install.py --agent claude        # project scope
python3 scripts/install.py --agent opencode --personal
python3 scripts/install.py --agent codex --dry-run
```

**Core in Node:** `const core = require('./core.js')` — zero dependencies,
zero network. `core.checkReply(reply, truth)`, `core.evaluatePack(pack)`.
