# ENIGMA — Team Task Board (Procom 2022 hackathon project)

ENIGMA is a small Trello-style task management app: users sign up, log in, and
create task boards for tracking team work. It was built in 24 hours for the
Procom 2022 Web Development Competition at FAST NUCES Karachi, and is preserved
here as a hackathon-era project — cleaned up and documented, but not
modernized.

Note on the repository name: despite "MERN" in the name, the database is
**MySQL**, not MongoDB (React + Express + Node + MySQL).

## Tech stack

- **Frontend:** React 17 (Create React App), Chakra UI, React Router 6, Axios
- **Backend:** Node.js, Express 4
- **Database:** MySQL (`mysql2` driver)
- **Auth:** JWT access token stored in an httpOnly cookie
- **Uploads:** profile pictures uploaded client-side to Cloudinary (unsigned preset)

## What actually works

- Sign up with name, email, password, and avatar upload
- Log in; a JWT cookie (30 min) gates the `/user` routes
- Create a board (title + description) and list your boards
- List registered users (for inviting to a board)

The dashboard also renders a four-column kanban view (To Do / Progress /
Code Review / Done) with HTML5 drag-and-drop between columns — but the cards
are hardcoded placeholder data, and the "Add Card", "Invite", and search
controls are UI mock-ups that were never wired to the backend before the
24-hour deadline. The database schema (`backend/config/schema.sql`) includes
`CARD`, `LISTTYPE`, and `UTIMESTAMP` tables for those planned features.

## Project structure

```
backend/
  server.js              # entry point (loads config/config.env, starts Express)
  app.js                 # Express app, CORS, routes
  config/
    database.js          # MySQL connection (env-driven)
    schema.sql           # database + table definitions (run once)
    config.env.example   # template for config/config.env
  middleware/JWT.js      # token creation/validation
  controller/            # register/login + board endpoints
  routes/                # /security and /user routers
frontend/
  src/
    config.js            # API base URL + Cloudinary settings (env-overridable)
    PagesLayout/         # HomePage (login/signup tabs), AddBoardPage (dashboard)
    components/          # Feature.jsx (kanban column with drag-and-drop)
```

## Running locally

Prerequisites: Node.js, npm, and a local MySQL server.

1. **Database** — run `backend/config/schema.sql` against MySQL (creates the
   `PROCOM` database and tables).

2. **Backend**

   ```bash
   cd backend
   cp config/config.env.example config/config.env   # then edit values
   npm install
   npm start        # nodemon server.js, listens on PORT (default 5000)
   ```

3. **Frontend**

   ```bash
   cd frontend
   npm install
   npm start        # CRA dev server on http://localhost:3000
   ```

   Defaults (API at `http://localhost:5000`, the original Cloudinary upload
   target) live in `src/config.js` and can be overridden via a `.env` file —
   see `frontend/.env.example`. Avatar upload requires your own Cloudinary
   unsigned upload preset.

### Environment variables (backend/config/config.env)

| Variable | Purpose |
| --- | --- |
| `PORT` | Express port (frontend expects 5000) |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_DATABASE` | MySQL connection (`DB_DATABASE=PROCOM`) |
| `JWT_SECRET` | Secret for signing JWT access tokens (required) |

## API

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| POST | `/security/signup` | — | Register (`email`, `password`, `fname`, `img`) |
| POST | `/security/login` | — | Log in; sets `accessToken` cookie |
| GET | `/user/board` | cookie | List the current user's boards |
| POST | `/user/board` | cookie | Create a board (`title`, `description`) |
| GET | `/user/memberBoard` | cookie | List all registered users |
| POST | `/user/memberBoard` | cookie | Add a member to a board (see limitations) |

## Known limitations (hackathon-era, left as-is)

- **Passwords are stored and compared in plain text.** Do not reuse real
  credentials. (bcrypt is in the dependencies but was never wired up.)
- Cards, search, and board invitations are frontend mock-ups with placeholder
  data; drag-and-drop state is not persisted.
- `POST /user/memberBoard` reads the target board id from a server-side
  `scratch/BOARDID` file (node-localstorage) that nothing writes anymore, so
  it only works if that file is created manually.
- No automated tests. Dependencies date from early 2022 (React 17,
  react-scripts 5). During the 2026 cleanup, `npm install` for both packages
  and the CRA production build were verified on Node 26 (jsonwebtoken was
  bumped to v9 to fix a crash on modern Node); the full app was not run
  end-to-end against a live database.
- The backend crashes at startup if MySQL is unreachable (the connection has
  no error handler) — start MySQL before `npm start`.
- Login responses include the user row (including the stored password field).

## Developers

Built by **Abdullah Tilal Khan**, **Sadeem Sattar**, and **Salman Ahmed Khan**
at Procom 2022.
