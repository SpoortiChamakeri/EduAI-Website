# EduAI — AI Education Assistant

A responsive React + Vite website for an AI-powered learning assistant. Botpress Webchat supplies the conversational AI.

## Features
- Responsive desktop, tablet and mobile landing page
- Mathematics, Physics, Chemistry, Biology, English and Computer Science subject cards
- AI Quiz Generator, Homework Helper and Study Planner entry points
- Botpress chat launch integration
- Basic SEO metadata and accessible navigation

## Requirements
- Node.js 18 or newer
- npm
- A published Botpress bot with Webchat enabled

## Run locally
1. Extract this project folder.
2. Open a terminal in `EduAI-Website`.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Connect your Botpress bot
The exact embed snippet is unique to your bot and has not been provided in this chat, so a clearly marked insertion point is included.

1. In Botpress, select your bot.
2. Go to **Webchat → Deploy Settings**.
3. Copy the complete **Embed Code**.
4. Open `index.html`.
5. Replace `<!-- PASTE YOUR BOTPRESS EMBED CODE HERE -->` with the complete snippet, inside `<head>` and before `</head>`.
6. Save and reload the website.

Paste both script tags exactly as supplied by Botpress. Do not use example URLs or paste the snippet into `src/main.jsx`.

Official docs:
- https://botpress.com/docs/webchat/get-started/quick-start/
- https://botpress.com/docs/webchat/get-started/embedding-webchat/

## Production build
Run `npm run build`. Vite writes production files to `dist/`. Test with `npm run preview`.

## Deploy with Vercel
1. Upload the contents of this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Click **Deploy**, then test the deployed URL and Botpress widget.

## Project structure
```text
EduAI-Website/
├── index.html
├── package.json
├── README.md
├── BOTPress-Integration-Guide.md
├── .gitignore
└── src/
    ├── main.jsx
    └── styles.css
```

## Scope and limitations
This is a front-end website. Botpress handles live AI conversation. There is no student login, database, stored grades or backend in this starter project. Add these only if required by the project brief. Never publish private credentials in frontend code.
