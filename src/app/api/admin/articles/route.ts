import { NextResponse } from "next/server";
import { listAll, saveArticle, type ArticleInput } from "@/lib/blog/articles";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ articles: await listAll() });
}

export async function POST(req: Request) {
  try {
    const input = (await req.json()) as ArticleInput;
    return NextResponse.json({ article: await saveArticle(null, input) });
  } catch (e) {
    return NextResponse.json({ error: String(e instanceof Error ? e.message : e) }, { status: 500 });
  }
}
