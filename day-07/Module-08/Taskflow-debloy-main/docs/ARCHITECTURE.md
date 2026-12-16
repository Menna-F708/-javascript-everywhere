# Architecture

Taskflow is two separate apps in one repository:

- `client/` is the React + TypeScript front end (Vite).
- `server/` is the Node API (json-server plus one `/login` route).

They only talk over HTTP. The client reads the API address from `VITE_API_URL`.

## Client (`client/src`)

| Folder | What goes there |
| --- | --- |
| `routes/` | `AppRoutes.tsx`: every URL of the app in one place. |
| `pages/` | One file per route (`TasksPage`, `ProjectPage`, `TaskDetailsPage`, `LoginPage`, `ProfilePage`, `NotFoundPage`). A page loads data from context and arranges components. |
| `components/layout/` | The app shell: `AppLayout`, `Header`, `Sidebar`, `Toolbar`, `Footer`, `PageShell`. |
| `components/tasks/` | Everything about tasks: `TaskList`, `TaskCard`, `TaskForm`, `TaskFilters`, `TaskStats`, `UndoDeleteDialog`. |
| `components/projects/` | Project-only components (`ProjectHeader`). |
| `components/auth/` | `ProtectedRoute`. |
| `components/ui/` | Small reusable pieces with no app logic: `Badge`, `Section`, `ProgressBar`, `EmptyState`, `BackLink`, `Logo`, `ErrorMessage`. |
| `context/` | Contexts, their providers and the tasks reducer (`AppProviders` wraps all three). |
| `api/` | The only place that calls `fetch`. One file per resource (`tasks`, `projects`, `auth`) on top of `client.ts`. |
| `hooks/` | Reusable hooks (`useLocalStorage`, `useDocumentTitle`, `useTaskFilters`). |
| `utils/` | Pure functions with tests (`filterTasks`, `progress`, `countBy`, `countDueThisWeek`, `isOverdue`). |
| `constants/` | Values shared by several files (status labels and the "next status" map). |
| `types/` | Shared TypeScript types (`Task`, `Project`, `User`). |
| `styles/` | CSS, one file per component or area. `index.css` imports them in a fixed order. |

### How data flows

1. `AppProviders` loads projects and tasks once through `api/`.
2. Pages read them with `useTasksContext()` / `useProjectsContext()`.
3. Changes (add, update, delete) go through `TasksProvider`, which calls the API and then updates the reducer.

### Pages that share a layout

`TasksPage` and `ProjectPage` are children of `AppLayout`. The layout owns the search box, the status filter and the "new task" form, and passes them down with the router's `<Outlet context>`. Pages read them with `useAppLayout()`.

## Server (`server/`)

- `server.js`: starts json-server on `PORT` (default `3001`), adds `GET /health` and `POST /login`, and hides `/users`.
- `db.seed.json`: the starting data (committed).
- `db.json`: the working copy json-server writes to. It is created from the seed on first start and is git-ignored. `npm run reset` restores the seed.

## Adding things

- **New page:** create `pages/MyPage.tsx`, add a `<Route>` in `routes/AppRoutes.tsx`.
- **New component:** put it in the folder of its feature, and its CSS in the matching `styles/` folder, then add the `@import` to `styles/index.css`.
- **New API call:** add a function in `api/<resource>.ts` and export it from `api/index.ts`.
- **New hook / helper:** `hooks/` for hooks, `utils/` for pure functions (add a test next to it).
