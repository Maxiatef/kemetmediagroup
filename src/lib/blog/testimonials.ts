import "server-only";
import type { Database } from "sql.js";
import { openDb, saveDb, serialized } from "./db";
import { dataUrlToFile } from "./images";

export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  photo: string;
  source: string;
  visible: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type TestimonialInput = Omit<Testimonial, "id" | "created_at" | "updated_at">;

function rows(db: Database, query: string, params: (string | number)[] = []): Testimonial[] {
  const stmt = db.prepare(query);
  stmt.bind(params);
  const out: Testimonial[] = [];
  while (stmt.step()) {
    const r = stmt.getAsObject() as Record<string, unknown>;
    out.push({ ...(r as unknown as Testimonial), visible: Number(r.visible) === 1 });
  }
  stmt.free();
  return out;
}

const ORDER = "ORDER BY sort_order ASC, id DESC";

/** Testimonials shown on the website. */
export async function listVisibleTestimonials() {
  // Never break the public site: if the database can't be read, show no testimonials.
  try {
    const db = await openDb();
    const list = rows(db, `SELECT * FROM testimonials WHERE visible = 1 ${ORDER}`);
    db.close();
    return list;
  } catch (e) {
    console.error("Could not read testimonials:", e);
    return [];
  }
}

/** All testimonials, for the admin. */
export async function listTestimonials() {
  const db = await openDb();
  const list = rows(db, `SELECT * FROM testimonials ${ORDER}`);
  db.close();
  return list;
}

export function saveTestimonial(id: number | null, input: TestimonialInput) {
  return serialized(async () => {
    if (!input.quote?.trim() || !input.name?.trim()) throw new Error("Quote and name are required.");
    const db = await openDb();
    const now = new Date().toISOString();
    const images: { name: string; data: Uint8Array }[] = [];
    let photo = input.photo || "";
    if (photo.startsWith("data:")) {
      const f = await dataUrlToFile(photo, 400);
      if (f) {
        images.push(f);
        photo = f.url;
      }
    }
    const values = [
      input.quote.trim(),
      input.name.trim(),
      (input.role || "").trim(),
      (input.company || "").trim(),
      Math.min(5, Math.max(0, Math.round(Number(input.rating) || 0))),
      photo,
      (input.source || "").trim(),
      input.visible ? 1 : 0,
      Math.round(Number(input.sort_order) || 0),
    ];
    let savedId = id;
    if (id && rows(db, "SELECT * FROM testimonials WHERE id = ?", [id]).length) {
      db.run(
        "UPDATE testimonials SET quote=?, name=?, role=?, company=?, rating=?, photo=?, source=?, visible=?, sort_order=?, updated_at=? WHERE id=?",
        [...values, now, id]
      );
    } else {
      db.run(
        "INSERT INTO testimonials (quote, name, role, company, rating, photo, source, visible, sort_order, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
        [...values, now, now]
      );
      savedId = Number(db.exec("SELECT last_insert_rowid()")[0].values[0][0]);
    }
    const [saved] = rows(db, "SELECT * FROM testimonials WHERE id = ?", [savedId!]);
    await saveDb(db, images);
    db.close();
    return saved;
  });
}

export function deleteTestimonial(id: number) {
  return serialized(async () => {
    const db = await openDb();
    const exists = rows(db, "SELECT * FROM testimonials WHERE id = ?", [id]).length > 0;
    if (exists) {
      db.run("DELETE FROM testimonials WHERE id = ?", [id]);
      await saveDb(db, []);
    }
    db.close();
    return exists;
  });
}
