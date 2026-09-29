# Union Alpha playground

Tiny, dependency-free scripts that talk to OpenRouter's free `stealth/union-alpha` model.
The key is read from the `OPENROUTER_API_KEY` environment variable (already stored via `setx`).

## Run

- Press **F5** and pick **Chat with Union Alpha** for an interactive, streaming chat.
- Or **Terminal > Run Task > Chat with Union Alpha**.
- Or in the terminal: `node chat.mjs` / `node once.mjs "your question"`.

Type `exit` to leave the chat.

## If you see "OPENROUTER_API_KEY is not set"

VS Code was opened before the key was stored. Close VS Code fully and reopen it.
