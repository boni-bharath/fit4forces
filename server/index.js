import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import { getDb } from "./db.js";
import { getGuidanceReply } from "./guidance.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.join(__dirname, "..", "dist");

const app = express();
app.set("trust proxy", 1);

const PORT = Number(process.env.PORT || 3001);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:8080";
const SERVE_FRONTEND = process.env.SERVE_FRONTEND !== "false" && existsSync(DIST_DIR);

const AUTH_COOKIE_NAME = "fit4forces_session";
const COOKIE_SECRET = process.env.COOKIE_SECRET || "dev-secret-change-me";

function normalizeName(name) {
  return String(name || "").trim().toLowerCase();
}

function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function sign(value) {
  // Very small signed-cookie helper (avoids pulling in a full session store)
  // Format: base64(payload).base64(signature)
  const payload = Buffer.from(String(value), "utf8").toString("base64url");
  const signature = Buffer.from(`${payload}.${COOKIE_SECRET}`, "utf8").toString("base64url");
  return `${payload}.${signature}`;
}

function unsign(signedValue) {
  if (!signedValue || typeof signedValue !== "string") return null;
  const [payload, signature] = signedValue.split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(`${payload}.${COOKIE_SECRET}`, "utf8").toString("base64url");
  if (expected !== signature) return null;
  return Buffer.from(payload, "base64url").toString("utf8");
}

function userFromRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    age: row.age,
    weight: row.weight,
    height: row.height ?? undefined,
    goals: safeJsonParse(row.goals_json, []),
  };
}

function getUserIdFromRequest(req) {
  const raw = req.cookies[AUTH_COOKIE_NAME];
  const userId = Number(unsign(raw));
  return Number.isFinite(userId) && userId > 0 ? userId : null;
}

function cookieOptions(req) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: Boolean(req.secure),
    path: "/",
    maxAge: 1000 * 60 * 60 * 24 * 30,
  };
}

function clearCookieOptions(req) {
  return {
    path: "/",
    secure: Boolean(req.secure),
  };
}

app.use(express.json({ limit: "256kb" }));
app.use(cookieParser());
app.use(
  cors({
    origin: SERVE_FRONTEND ? true : CLIENT_ORIGIN,
    credentials: true,
  }),
);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.get("/api/auth/me", async (req, res) => {
  const db = await getDb();
  const raw = req.cookies[AUTH_COOKIE_NAME];
  const userId = Number(unsign(raw));
  if (!userId) return res.json({ user: null });

  const row = await db.get("SELECT * FROM users WHERE id = ?", userId);
  return res.json({ user: userFromRow(row) });
});

app.post("/api/auth/signup", async (req, res) => {
  const db = await getDb();
  const name = String(req.body?.name ?? "").trim();
  const password = String(req.body?.password ?? "").trim();
  const age = Number(req.body?.age);
  const weight = Number(req.body?.weight);
  const height = req.body?.height === undefined || req.body?.height === null ? null : Number(req.body?.height);
  const goals = Array.isArray(req.body?.goals) ? req.body.goals : [];

  if (!name || !password) return res.status(400).json({ error: "Name and password required" });
  if (!Number.isFinite(age) || age <= 0) return res.status(400).json({ error: "Valid age required" });
  if (!Number.isFinite(weight) || weight <= 0) return res.status(400).json({ error: "Valid weight required" });
  if (!goals.length) return res.status(400).json({ error: "Select at least one goal" });

  const nameNormalized = normalizeName(name);
  const existing = await db.get("SELECT id FROM users WHERE name_normalized = ?", nameNormalized);
  if (existing) return res.status(409).json({ error: "Name already taken" });

  const passwordHash = await bcrypt.hash(password, 10);
  const goalsJson = JSON.stringify(goals);

  const result = await db.run(
    "INSERT INTO users (name, name_normalized, password_hash, age, weight, height, goals_json) VALUES (?, ?, ?, ?, ?, ?, ?)",
    name,
    nameNormalized,
    passwordHash,
    age,
    weight,
    height,
    goalsJson,
  );

  const userId = result.lastID;
  const row = await db.get("SELECT * FROM users WHERE id = ?", userId);

  res.cookie(AUTH_COOKIE_NAME, sign(String(userId)), cookieOptions(req));

  return res.json({ user: userFromRow(row) });
});

app.post("/api/auth/login", async (req, res) => {
  const db = await getDb();
  const name = String(req.body?.name ?? "").trim();
  const password = String(req.body?.password ?? "").trim();
  if (!name || !password) return res.status(400).json({ error: "Name and password required" });

  const nameNormalized = normalizeName(name);
  const row = await db.get("SELECT * FROM users WHERE name_normalized = ?", nameNormalized);
  if (!row) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, row.password_hash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  res.cookie(AUTH_COOKIE_NAME, sign(String(row.id)), cookieOptions(req));

  return res.json({ user: userFromRow(row) });
});

app.post("/api/auth/logout", (req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, clearCookieOptions(req));
  return res.json({ ok: true });
});

app.post("/api/guidance/chat", async (req, res) => {
  const userId = getUserIdFromRequest(req);
  if (!userId) return res.status(401).json({ error: "Login required" });

  const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = incoming
    .filter((m) => m && (m.role === "user" || m.role === "assistant"))
    .map((m) => ({
      role: m.role,
      content: String(m.content || "").trim().slice(0, 4000),
    }))
    .filter((m) => m.content);

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) return res.status(400).json({ error: "A user message is required" });

  let userContext = null;
  try {
    const db = await getDb();
    const row = await db.get("SELECT * FROM users WHERE id = ?", userId);
    userContext = userFromRow(row);
  } catch {
    userContext = null;
  }

  try {
    const reply = await getGuidanceReply(messages, userContext);
    const source = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY ? "ai" : "knowledge";
    return res.json({ reply, source });
  } catch (err) {
    console.error("[guidance/chat]", err);
    return res.status(500).json({ error: "Could not generate a response. Please try again." });
  }
});

if (SERVE_FRONTEND) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) {
      return next();
    }
    res.sendFile(path.join(DIST_DIR, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
  if (SERVE_FRONTEND) {
    console.log(`Frontend served from ${DIST_DIR}`);
    console.log(`Open on this PC: http://localhost:${PORT}`);
  } else {
    console.log(`CORS origin: ${CLIENT_ORIGIN}`);
  }
});

