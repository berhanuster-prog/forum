# AI-Powered Evangadi Forum

A question and answer forum for students. Members ask questions, share answers
and learn together, with AI to help them find similar questions and get support.

**Live site:** https://forums.berhanumamo.com

![Home page](docs/screenshot.jpg)

## Features

- Secure sign up and login
- Questions, answers and bookmarks
- Search by keyword or by meaning, using Gemini embeddings
- AI assistant for quick help
- Knowledge base: upload PDF documents and ask questions about them
- Notifications and profile settings
- Reports for administrators

## Built with

React, Vite, Node.js, Express, MySQL, Google Gemini API

## Run it on your computer

You need Node.js 22 or newer, a MySQL database, and a
[Gemini API key](https://aistudio.google.com/apikey).

1. Create an empty MySQL database and import `backend/db/add-missing-tables.sql` into it.
2. Start the backend:

   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```

   Fill in `.env`, then run:

   ```bash
   npm start
   ```

3. In a second terminal, start the frontend:

   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```

New members are normal users. To make someone an administrator, set `role` to
`admin` for that person in the `users` table.

Never put your `.env` files on GitHub.

## Put it online

- **Backend:** upload the `backend` folder without `node_modules` and `.env` as a
  Node.js app, set the environment variables at your host, and start `index.js`.
- **Frontend:** set `VITE_API_BASE_URL` to the backend address, run
  `npm run build`, and upload everything inside `dist`, including `.htaccess`.

## Credits

This was built as a team project at Evangadi. The original team repository, with
everyone's contributions, is
[Erkunet/AIPoweredEvangadiForum](https://github.com/Erkunet/AIPoweredEvangadiForum).

This copy is maintained by Berhanu Mamo.
