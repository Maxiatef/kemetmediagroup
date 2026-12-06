import { NextResponse } from "next/server";
import { listTestimonials, saveTestimonial, type TestimonialInput } from "@/lib/blog/testimonials";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ testimonials: await listTestimonials() });
}

export async function POST(req: Request) {
  try {
    return NextResponse.json({ testimonial: await saveTestimonial(null, (await req.json()) as TestimonialInput) });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 400 });
  }
}
