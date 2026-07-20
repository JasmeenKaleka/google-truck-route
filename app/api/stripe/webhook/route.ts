import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { jsonHeaders } from "@/lib/security";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Stripe webhook is not configured." }, { status: 503, headers: jsonHeaders() });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400, headers: jsonHeaders() });
  }

  try {
    const body = await request.text();
    const event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const supabase = getSupabaseAdmin();

      if (supabase) {
        await supabase.from("donations").insert({
          stripe_session_id: session.id,
          amount_total: session.amount_total,
          currency: session.currency,
          cadence: session.metadata?.cadence || "one_time",
          payment_status: session.payment_status
        });
      }
    }

    return NextResponse.json({ received: true }, { headers: jsonHeaders() });
  } catch {
    return NextResponse.json({ error: "Invalid Stripe webhook payload." }, { status: 400, headers: jsonHeaders() });
  }
}
