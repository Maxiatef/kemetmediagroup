import "server-only";
import crypto from "node:crypto";
import sharp from "sharp";
import sanitizeHtml from "sanitize-html";
import type { Database } from "sql.js";
import { openDb, saveDb, serialized } from "./db";

export type Article = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  category: string;
  tags: string[];
  content: string;
  status: "draft" | "published";
  author: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ArticleInput = Omit<Article, "id" | "created_at" | "updated_at" | "published_at" | "slug"> & { slug?: string };

function rows(db: Database, query: string, params: (string | number | null)[] = []): Article[] {
  const stmt = db.prepare(query);
  stmt.bind(params);
  const out: Article[] = [];
  while (stmt.step()) {
    const r = stmt.getAsObject() as Record<string, unknown>;
    out.push({ ...(r as unknown as Article), tags: JSON.parse(String(r.tags || "[]")) });
  }
  stmt.free();
  return out;
}

export function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9؀-ۿ]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || `article-${Date.now()}`
  );
}

/* ------------------------------------------------------------ Reading */

/** Published articles for the public site (reads the deployed database file). */
export async function listPublished() {
  // Never break the public site: if the database can't be read, show no articles.
  try {
    const db = await openDb();
    const list = rows(db, "SELECT * FROM articles WHERE status = 'published' ORDER BY published_at DESC");
    db.close();
    return list;
  } catch (e) {
    console.error("Could not read articles:", e);
    return [];
  }
}

export async function getPublished(slug: string) {
  try {
    const db = await openDb();
    const [a] = rows(db, "SELECT * FROM articles WHERE slug = ? AND status = 'published'", [slug]);
    db.close();
    return a ?? null;
  } catch (e) {
    console.error("Could not read article:", e);
    return null;
  }
}

/** All articles for the admin (reads the newest copy). */
export async function listAll() {
  const db = await openDb();
  const list = rows(db, "SELECT * FROM articles ORDER BY updated_at DESC");
  db.close();
  return list;
}

export async function getById(id: number) {
  const db = await openDb();
  const [a] = rows(db, "SELECT * FROM articles WHERE id = ?", [id]);
  db.close();
  return a ?? null;
}

/* ------------------------------------------------------------ Images */

/**
 * The editor embeds new images as data URLs. On save we turn each one into a
 * compressed .webp file in public/uploads and point the article at it.
 */
async function extractImages(html: string, cover: string) {
  const images: { name: string; data: Uint8Array }[] = [];
  const cache = new Map<string, string>();

  async function toFile(dataUrl: string) {
    if (cache.has(dataUrl)) return cache.get(dataUrl)!;
    const m = dataUrl.match(/^data:(image\/[a-z+]+);base64,(.+)$/);
    if (!m) return dataUrl;
    const buf = Buffer.from(m[2], "base64");
    const hash = crypto.createHash("sha1").update(buf).digest("hex").slice(0, 12);
    let name: string;
    let data: Uint8Array;
    if (m[1] === "image/svg+xml") {
      name = `${hash}.svg`;
      data = buf;
    } else {
      name = `${hash}.webp`;
      data = await sharp(buf).rotate().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    }
    images.push({ name, data });
    const url = `/uploads/${name}`;
    cache.set(dataUrl, url);
    return url;
  }

  // Shapes are small SVGs: keep them inline. Only raster images become files.
  const found = [...html.matchAll(/src="(data:image\/(?:png|jpe?g|webp|gif);base64,[^"]+)"/g)].map((m) => m[1]);
  for (const d of found) html = html.split(d).join(await toFile(d));
  if (cover.startsWith("data:")) cover = await toFile(cover);
  return { html, cover, images };
}

function clean(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "img",
      "figure",
      "figcaption",
      "mark",
      "u",
      "s",
      "span",
      "h1",
      "h2",
      "h3",
      "h4",
      "hr",
    ],
    allowedAttributes: {
      "*": ["style", "class", "data-shape", "data-align"],
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "style", "data-shape", "class"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel", "data"],
    allowedSchemesByTag: { img: ["http", "https", "data"] },
    allowedStyles: {
      "*": {
        "text-align": [/^(left|right|center|justify)$/],
        color: [/^#[0-9a-f]{3,8}$/i, /^rgb\(/],
        "background-color": [/^#[0-9a-f]{3,8}$/i, /^rgb\(/],
        width: [/^\d+(px|%)$/],
      },
    },
  });
}

/* ------------------------------------------------------------ Writing */

export async function saveArticle(id: number | null, input: ArticleInput) {
  return serialized(() => saveArticleNow(id, input));
}

async function saveArticleNow(id: number | null, input: ArticleInput) {
  const db = await openDb();
  const now = new Date().toISOString();
  const { html, cover, images } = await extractImages(input.content, input.cover);
  const content = clean(html);

  let slug = slugify(input.slug || input.title);
  const clash = rows(db, "SELECT * FROM articles WHERE slug = ? AND id != ?", [slug, id ?? -1]);
  if (clash.length) slug = `${slug}-${Date.now().toString(36)}`;

  const existing = id ? rows(db, "SELECT * FROM articles WHERE id = ?", [id])[0] : null;
  const publishedAt =
    input.status === "published" ? existing?.published_at || now : existing?.published_at ?? null;

  const values = [
    slug,
    input.title.trim() || "Untitled",
    input.excerpt.trim(),
    cover,
    input.category.trim(),
    JSON.stringify(input.tags.map((t) => t.trim()).filter(Boolean)),
    content,
    input.status,
    input.author.trim(),
    publishedAt,
  ];

  if (existing) {
    db.run(
      `UPDATE articles SET slug=?, title=?, excerpt=?, cover=?, category=?, tags=?, content=?, status=?, author=?, published_at=?, updated_at=? WHERE id=?`,
      [...values, now, existing.id]
    );
  } else {
    db.run(
      `INSERT INTO articles (slug, title, excerpt, cover, category, tags, content, status, author, published_at, created_at, updated_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      [...values, now, now]
    );
  }
  const [saved] = rows(db, "SELECT * FROM articles WHERE slug = ?", [slug]);
  await saveDb(db, images);
  db.close();
  return saved;
}

export async function deleteArticle(id: number) {
  return serialized(() => deleteArticleNow(id));
}

async function deleteArticleNow(id: number) {
  const db = await openDb();
  const [a] = rows(db, "SELECT * FROM articles WHERE id = ?", [id]);
  if (!a) {
    db.close();
    return false;
  }
  db.run("DELETE FROM articles WHERE id = ?", [id]);
  await saveDb(db, []);
  db.close();
  return true;
}
