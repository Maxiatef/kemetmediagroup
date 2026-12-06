import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";

/**
 * All blog data lives in ONE folder on the server (default: ./data next to the app):
 *   data/blog.db      the SQLite database (every article)
 *   data/uploads/     uploaded images, served at /uploads/<file>
 *
 * Change the location with BLOG_DATA_DIR in .env (use an absolute path on the server,
 * e.g. /var/kemet-data, so redeploying the code never touches your articles).
 * Back up this one folder and you have backed up the whole blog.
 */
export const DATA_DIR = path.resolve(process.env.BLOG_DATA_DIR || path.join(process.cwd(), "data"));
export const DB_FILE = path.join(DATA_DIR, "blog.db");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

let SQL: Promise<SqlJsStatic> | null = null;
function sql() {
  if (!SQL) {
    SQL = initSqlJs({
      locateFile: (file: string) => path.join(process.cwd(), "node_modules", "sql.js", "dist", file),
    });
  }
  return SQL;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS articles (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  excerpt      TEXT NOT NULL DEFAULT '',
  cover        TEXT NOT NULL DEFAULT '',
  category     TEXT NOT NULL DEFAULT '',
  tags         TEXT NOT NULL DEFAULT '[]',
  content      TEXT NOT NULL DEFAULT '',
  status       TEXT NOT NULL DEFAULT 'draft',
  author       TEXT NOT NULL DEFAULT '',
  published_at TEXT,
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS testimonials (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  quote       TEXT NOT NULL,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL DEFAULT '',
  company     TEXT NOT NULL DEFAULT '',
  rating      INTEGER NOT NULL DEFAULT 5,
  photo       TEXT NOT NULL DEFAULT '',
  source      TEXT NOT NULL DEFAULT '',
  visible     INTEGER NOT NULL DEFAULT 1,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);`;

export async function openDb(): Promise<Database> {
  const S = await sql();
  let bytes: Uint8Array | null = null;
  try {
    bytes = new Uint8Array(await fs.readFile(DB_FILE));
  } catch {
    bytes = null;
  }
  const db = bytes ? new S.Database(bytes) : new S.Database();
  db.run(SCHEMA);
  return db;
}

/** One save at a time, so two admins saving together never overwrite each other. */
let queue: Promise<unknown> = Promise.resolve();
export function serialized<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

/** Write the database and any new images to disk (atomic: write to a temp file, then rename). */
export async function saveDb(db: Database, images: { name: string; data: Uint8Array }[]) {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  await Promise.all(images.map((i) => fs.writeFile(path.join(UPLOADS_DIR, i.name), i.data)));
  const tmp = `${DB_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, db.export());
  await fs.rename(tmp, DB_FILE);
}
