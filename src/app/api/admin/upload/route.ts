import { NextResponse } from "next/server";
import sharp from "sharp";

export const runtime = "nodejs";

/**
 * Shrinks an uploaded image and returns it as a data URL for the editor.
 * It becomes a real file in public/uploads when the article is saved.
 */
export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (file.size > 15 * 1024 * 1024) return NextResponse.json({ error: "Image is larger than 15 MB" }, { status: 400 });
  try {
    const out = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    return NextResponse.json({ url: `data:image/webp;base64,${out.toString("base64")}` });
  } catch {
    return NextResponse.json({ error: "That file is not a supported image" }, { status: 400 });
  }
}
