import { NextResponse } from "next/server";
import { deleteArticle, getById, saveArticle, type ArticleInput } from "@/lib/blog/articles";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const a = await getById(Number((await params).id));
  return a ? NextResponse.json({ article: a }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function PUT(req: Request, { params }: Ctx) {
  try {
    const input = (await req.json()) as ArticleInput;
    return NextResponse.json({ article: await saveArticle(Number((await params).id), input) });
  } catch (e) {
    return NextResponse.json({ error: String(e instanceof Error ? e.message : e) }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: Ctx) {
  try {
    const ok = await deleteArticle(Number((await params).id));
    return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (e) {
    return NextResponse.json({ error: String(e instanceof Error ? e.message : e) }, { status: 500 });
  }
}
