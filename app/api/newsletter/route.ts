import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { ZodError } from "zod";
import { brand } from "@/lib/content";
import { assertSameOrigin, jsonHeaders, rateLimit } from "@/lib/security";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  if (!assertSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403, headers: jsonHeaders() });
  }

  const limited = rateLimit(request, "newsletter", 8, 60_000);
  if (!limited.ok) {
    return NextResponse.json({ error: "Too many requests. Please wait and try again." }, { status: 429, headers: jsonHeaders() });
  }

  try {
    const payload = newsletterSchema.parse(await request.json());
    const supabase = getSupabaseAdmin();

    if (supabase) {
      await supabase.from("newsletter_subscribers").upsert({
        email: payload.email,
        consent: payload.consent,
        consent_source: "website"
      }, { onConflict: "email" });
    }

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Google Truck Route <notifications@resend.dev>",
        to: brand.email,
        subject: "New newsletter signup",
        text: `Newsletter signup with CASL consent: ${payload.email}`
      });
    }

    return NextResponse.json({ message: "Thanks. Your newsletter consent has been recorded." }, { headers: jsonHeaders() });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Enter a valid email and provide consent." }, { status: 400, headers: jsonHeaders() });
    }

    return NextResponse.json({ error: "Unable to record newsletter signup right now." }, { status: 500, headers: jsonHeaders() });
  }
}
