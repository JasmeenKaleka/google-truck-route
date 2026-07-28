import { z } from "zod";

export const faqSchema = z.object({
  question: z
    .string()
    .trim()
    .min(5, "Question must be at least 5 characters.")
    .max(300, "Question cannot exceed 300 characters."),

  answer: z
    .string()
    .trim()
    .min(10, "Answer must be at least 10 characters."),

  display_order: z.coerce
    .number()
    .int()
    .min(1, "Display order must be at least 1."),

  is_active: z.boolean(),
});

export type FAQFormValues = z.input<typeof faqSchema>;