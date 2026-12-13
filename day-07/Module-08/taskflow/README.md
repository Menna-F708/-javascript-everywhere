 # Taskflow

A calm task manager. Organize tasks into projects, track your progress, and keep everything in sync with a small Node API.

![Taskflow dashboard](day-07/Module-08/taskflow/src/docs/lighthouse-accessibility.png)

**Live app:** https://taskflow-debloy-5cml.vercel.app/
**Live API:** https://taskflow-debloy.vercel.app/health

> The API is a demo on a free plan: changes are stored temporarily and can reset to the starting data.

## Features

- Create, duplicate, delete and **undo delete** for tasks
- Move a task through **To Do → In Progress → Done** with one click
- Projects with their own page, progress bar and empty state
- **Search** by title (press `/` to jump to the search box), filter by status, sort by title or due date
- Overdue dates are highlighted, and server errors show a clear message
- Dashboard summary: tasks per status, tasks due this week, overall progress
- Task details page and **deep links** (`/dashboard`, `/projects/1`, `/projects/1/tasks/3`) that survive a refresh
- Demo **login** and a protected profile page
- Responsive layout and accessible UI (Lighthouse accessibility score 96, see [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md))

## Tech stack

| Part | Tools |
| --- | --- |
| Front end | React 19, TypeScript (strict), Vite, React Router, plain CSS |
| API | Node.js, json-server 0.17 with a custom `/login` route |
| Testing | Vitest, React Testing Library, user-event |
| Quality | ESLint, `tsc` in strict mode, GitHub Actions CI |
| Hosting | Vercel (front end and API) |

## Project structure

```text
taskflow/
├── client/        React app (Vite + TypeScript)
│   └── src/       pages, components, context, api, hooks, utils, styles ...
├── server/        Node API (json-server)
│   ├── server.js
│   └── db.seed.json
├── docs/          screenshot, architecture, notes
├── render.yaml    API deployment (Render Blueprint)
└── package.json   shortcuts to run everything from the root
```

The full map of the `client/src` folders is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Run it locally

You need **Node.js 24 (24.15 or newer)**, or 22.22.2+ on the 22 line, plus npm. Check with `node -v`.

### 1. Get the code and install

```bash
git clone https://github.com/Menna-F708/Taskflow-debloy.git
cd Taskflow-debloy
npm run install:all
```

This installs the root, `client/` and `server/` dependencies and creates `client/.env.development` from `client/.env.example`.

### 2. Start the API and the app together

```bash
npm run dev
```

- App: http://localhost:5173
- API: http://localhost:3001 (try http://localhost:3001/tasks)

### Or start them separately (two terminals)

```bash
# Terminal 1: the API
cd server
npm install
npm start
```

```bash
# Terminal 2: the app
cd client
npm install
cp .env.example .env.development
npm run dev
```

### Demo login

| Email | Password |
| --- | --- |
| `menna@example.com` | `123456` |

The login is for practice only. It has no tokens or password hashing, so do not use real passwords.

### Reset the data

The API keeps its data in `server/db.json`, which is created from `server/db.seed.json` the first time it starts. To go back to the starting data:

```bash
cd server
npm run reset
```

## Environment variables

| Where | Name | Meaning | Example |
| --- | --- | --- | --- |
| `client` | `VITE_API_URL` | Address of the API. Required. | `http://localhost:3001` |
| `server` | `PORT` | Port the API listens on. Hosts set it for you. | `3001` (default) |

`VITE_API_URL` is read **when the app is built**, so after changing it on your host you must redeploy the front end.

## Run the tests

```bash
npm test
```

Or only the front end, in watch mode while you code:

```bash
cd client
npm run test:watch
```

Other checks:

```bash
npm run lint      # ESLint
npm run build     # type-check with tsc, then build for production
```

`npm run build` refuses a missing or `localhost` API address. To build on your computer, first create `client/.env.production.local` with your deployed API:

```bash
VITE_API_URL=https://taskflow-debloy.vercel.app
```

## Deploy

The repository is deployed as two Vercel projects.

### API on Vercel

1. In Vercel choose **Add New → Project** and import the repo.
2. Set **Root Directory** to `server` and the framework preset to **Node**.
3. Deploy, then open `/health` on the new address. You should see `{"status":"ok"}`.

### Front end on Vercel

1. In Vercel choose **Add New → Project** and import the repo.
2. Set **Root Directory** to `client`. Vite is detected automatically.
3. Add the environment variable `VITE_API_URL` with your API address (for example `https://taskflow-debloy.vercel.app`, no trailing slash needed).
4. Deploy.

[client/vercel.json](client/vercel.json) rewrites every path to `index.html`, so deep links like `/dashboard` still work after a refresh. For Netlify, [netlify.toml](netlify.toml) sets the build folder and `client/public/_redirects` holds the same rule; add `VITE_API_URL` in the site settings.

## Documentation

- [Architecture](docs/ARCHITECTURE.md): what each folder is for and where new code goes
- [Accessibility and performance](docs/ACCESSIBILITY.md): Lighthouse results and fixes
- [Notes](docs/NOTES.md) and [Reflection](docs/REFLECTION.md): how I planned each task and what I learned