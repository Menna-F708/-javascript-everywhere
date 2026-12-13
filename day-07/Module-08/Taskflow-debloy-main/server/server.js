import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import jsonServer from "json-server";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Hosts (Render, Railway, ...) tell us which port to use through PORT.
const PORT = Number(process.env.PORT) || 3001;

// db.seed.json is the starting data and is committed to git.
// db.json is the working copy that json-server writes to (it is git-ignored).
const seedPath = path.join(__dirname, "db.seed.json");
// On Vercel only /tmp is writable.
const isVercel = Boolean(process.env.VERCEL);
const dbPath =
  process.env.DB_PATH ??
  (isVercel ? "/tmp/db.json" : path.join(__dirname, "db.json"));

if (!fs.existsSync(dbPath)) {
  fs.copyFileSync(seedPath, dbPath);
}

const server = jsonServer.create();
const router = jsonServer.router(dbPath);

// Logger, gzip, CORS and no-cache headers.
server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

server.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Demo login: checks the credentials on the server and never returns the password.
// This is NOT real authentication (no hashing, no tokens).
server.post("/login", (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = router.db.get("users").find({ email, password }).value();

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const { password: _password, ...safeUser } = user;
  return res.json(safeUser);
});

// Users (and their passwords) are only reachable through /login.
server.use("/users", (_req, res) => {
  res.sendStatus(404);
});

// json-server also serves the whole database on /db, and ?_expand / ?_embed can
// pull users into other responses. Block both so passwords never leave the server.
server.use("/db", (_req, res) => {
  res.sendStatus(404);
});

server.use((req, res, next) => {
  if (req.query._expand !== undefined || req.query._embed !== undefined) {
    return res.status(400).json({ message: "_expand and _embed are disabled" });
  }
  return next();
});

server.use(router);

// Vercel calls the app itself (see api/index.js); elsewhere we start listening.
if (!isVercel) {
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Taskflow API running on port ${PORT}`);
  });
}

export default server;
