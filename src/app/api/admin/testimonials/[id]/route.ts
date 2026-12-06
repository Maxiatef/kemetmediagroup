import { NextResponse } from "next/server";
import { deleteTestimonial, saveTestimonial, type TestimonialInput } from "@/lib/blog/testimonials";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  try {
    const id = Number((await params).id);
    return NextResponse.json({ testimonial: await saveTestimonial(id, (await req.json()) as TestimonialInput) });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: Ctx) {
  const ok = await deleteTestimonial(Number((await params).id));
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}
