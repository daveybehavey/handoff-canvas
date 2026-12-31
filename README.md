# Handoff Canvas

Open index.html directly in a modern browser with JavaScript enabled. All assets are local. No server, build, or installation is needed.

1. Choose **Load example** to explore a fictional courier dashboard task, or start typing your own brief.
2. Describe the objective, context, and boundaries in prose. Put each acceptance check and each piece of evidence on its own line. The tool adds checkbox and bullet markers automatically.
3. Review the live Markdown. Replace any _Not specified_ placeholders as needed by filling in the corresponding fields.
4. Choose **Copy Markdown** and paste into your coding agent. If clipboard access is blocked, the preview is selected for manual copying with Ctrl+C or Command+C.
5. **Clear** resets all fields. Both clearing and loading the example ask before replacing existing text.

Use Tab and Shift+Tab to move between controls. Activate buttons with Enter or Space. The preview is keyboard focusable for scrolling.

## Limits and privacy

- The page makes no network requests, sends nothing to an agent, and uses no storage or telemetry. Save a copy before closing. Browser form restoration and system clipboard history are outside the tool's control.
- The preview shows Markdown source as text. HTML and Markdown characters are preserved in the copied output. A destination may interpret them as markup. Review untrusted content before sharing.
- Outer whitespace is trimmed and line endings are normalized. List fields skip blank lines and trim each item. Nested lists and multiline list items are unsupported.
- The section count measures nonempty fields. The tool does not assess completeness or run acceptance checks.

## Tests

From this folder, using an existing modern Node.js installation, run

    node test.js
    node --check app.js

The first command checks exact formatting, empty values, multiline input and special characters using Node's built-in assertions. The second checks browser script syntax. Neither exercises browser behavior. Node is only needed for tests.
