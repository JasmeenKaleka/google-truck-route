import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { ZodError } from "zod";
import { brand } from "@/lib/content";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { assertSameOrigin, jsonHeaders, rateLimit } from "@/lib/security";
import { contactSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  if (!assertSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403, headers: jsonHeaders() });
  }

  const limited = rateLimit(request, "contact", 5, 60_000);
  if (!limited.ok) {
    return NextResponse.json({ error: "Too many requests. Please wait and try again." }, { status: 429, headers: jsonHeaders() });
  }

  try {
    const payload = contactSchema.parse(await request.json());
    const supabase = getSupabaseAdmin();

    if (supabase) {
      await supabase.from("contact_submissions").insert({
        name: payload.name,
        email: payload.email,
        topic: payload.topic,
        message: payload.message,
        mode: payload.mode,
        consent: payload.consent
      });
    }

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Google Truck Route <notifications@resend.dev>",
        to: brand.email,
        replyTo: payload.email,
        subject: `${payload.mode === "consultation" ? "Consultation" : "Contact"}: ${payload.topic}`,
        text: `Name: ${payload.name}\nEmail: ${payload.email}\nTopic: ${payload.topic}\nConsent: ${payload.consent ? "yes" : "no"}\n\n${payload.message}`
      });
    }

    if (!supabase && !process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { message: "Your request is valid. Configure Resend or Supabase in .env.local to enable production delivery." },
        { headers: jsonHeaders() }
      );
    }

    return NextResponse.json({ message: "Thanks. Your message has been sent." }, { headers: jsonHeaders() });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Please complete all required fields with valid information." }, { status: 400, headers: jsonHeaders() });
    }

    return NextResponse.json({ error: "Unable to send your message right now." }, { status: 500, headers: jsonHeaders() });
  }
}
