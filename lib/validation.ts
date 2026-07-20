import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  topic: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(3000),
  mode: z.enum(["contact", "consultation"]).default("contact"),
  consent: z.literal(true)
});

export const newsletterSchema = z.object({
  email: z.string().trim().email().max(200),
  consent: z.literal(true)
});

export const donationSchema = z.object({
  amount: z.number().int().min(5).max(1000),
  cadence: z.enum(["one_time"]).default("one_time")
});
