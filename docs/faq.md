# FAQ

**Is this an LLM judge?** No. Deterministic extraction + diff — every
₹/%/date the bot uttered is checked against the approved sheet. Same
input, same verdict, every time.

**Is my data uploaded?** No. The web app is a single file and the core
makes zero network calls. Chat data never leaves your browser.

**How is this different from dashboard evals?** It is independent — the
vendor is not grading its own bot. Hinglish trap chats and number-words
extraction are built for India SMB bots, and it is not tied to any one
platform.

**Does it connect to a live bot?** Today it checks paste/export replies.
A live bot API is on the roadmap.

**Passed — so the bot is perfect?** No — passing is not a guarantee.
Keep adding trap chats, especially real customer questions from your
vertical.

**Got a wrong flag?** Open an issue or send a pull request with a
redacted example.
