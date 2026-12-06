import "server-only";
import crypto from "node:crypto";
import sharp from "sharp";

/** Turn a data-URL image (from the admin upload) into a small .webp file entry. */
export async function dataUrlToFile(dataUrl: string, maxWidth = 1800) {
  const m = dataUrl.match(/^data:(image\/[a-z+]+);base64,(.+)$/);
  if (!m) return null;
  const buf = Buffer.from(m[2], "base64");
  const hash = crypto.createHash("sha1").update(buf).digest("hex").slice(0, 12);
  if (m[1] === "image/svg+xml") return { name: `${hash}.svg`, data: new Uint8Array(buf), url: `/uploads/${hash}.svg` };
  const data = await sharp(buf).rotate().resize({ width: maxWidth, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  return { name: `${hash}.webp`, data: new Uint8Array(data), url: `/uploads/${hash}.webp` };
}
