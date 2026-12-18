# Crystal People (Lite)

React (Vite) + Tailwind CSS + Supabase + Google Gemini (free API).

## Setup
1.  Create a Supabase project, then run `schema.sql` in the SQL Editor.
2. Copy `.env.example` to `.env` and fill in the 3 keys.
3. `npm install` then `npm run dev`

## Demo logins
- Manager: `manager` / `admin123`
- Employee: `aarav` / `pass123` (20 names in src/users.js)

## AI features
- Manager: rough notes + scores -> polished, balanced feedback comment (the manager edits it before submitting)
- Employee: pichhle reviews ka trend summary + 2 next-month tips

## Deploy
Import the repo in Vercel and add the same 3 env vars.