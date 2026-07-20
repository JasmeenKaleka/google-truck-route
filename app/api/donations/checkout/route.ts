import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { ZodError } from "zod";
import { getSiteUrl } from "@/lib/env";
import { assertSameOrigin, jsonHeaders, rateLimit } from "@/lib/security";
import { donationSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  if (!assertSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403, headers: jsonHeaders() });
  }

  const limited = rateLimit(request, "donations", 6, 60_000);
  if (!limited.ok) {
    return NextResponse.json({ error: "Too many donation attempts. Please wait and try again." }, { status: 429, headers: jsonHeaders() });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Stripe is not configured yet. Add STRIPE_SECRET_KEY to .env.local." }, { status: 503, headers: jsonHeaders() });
  }

  try {
    const payload = donationSchema.parse(await request.json());
    const siteUrl = getSiteUrl();
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "cad",
            unit_amount: payload.amount * 100,
            product_data: {
              name: "Google Truck Route Support",
              description: "One-time donation"
            }
          }
        }
      ],
      metadata: {
        cadence: payload.cadence
      },
      success_url: `${siteUrl}/support?donation=success`,
      cancel_url: `${siteUrl}/support?donation=cancelled`
    });

    return NextResponse.json({ url: session.url }, { headers: jsonHeaders() });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: "Choose a valid one-time donation amount." }, { status: 400, headers: jsonHeaders() });
    }

    return NextResponse.json({ error: "Unable to start donation checkout." }, { status: 500, headers: jsonHeaders() });
  }
}
