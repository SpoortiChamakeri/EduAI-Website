# Botpress Webchat Integration

1. In your Botpress workspace, open your EduAI bot.
2. Select **Webchat → Deploy Settings**.
3. Copy the complete Embed Code.
4. Open `index.html` in this project.
5. Paste the full snippet in the `<head>` section, replacing the marked placeholder comment.
6. Keep both script tags together and use the exact URLs supplied by your Botpress dashboard.
7. Save, run `npm run dev`, and test the chat bubble.

If the widget does not appear, confirm the bot is published, the embed code is complete, the configuration script URL is correct, and Webchat changes have been published in Botpress.

The website buttons attempt to open the current `window.botpress.open()` API and include a legacy `window.botpressWebChat.sendEvent()` fallback. Botpress versions may expose different methods; if the chat bubble works but a card shortcut does not, adapt `openBotpress()` in `src/main.jsx` to the API for your installed Webchat version.

Official docs:
- https://botpress.com/docs/webchat/get-started/quick-start/
- https://botpress.com/docs/webchat/get-started/embedding-webchat/
