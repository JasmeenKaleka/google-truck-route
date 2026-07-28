import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(50, "Name cannot exceed 50 characters."),

  slug: z
    .string()
    .trim()
    .min(2, "Slug is required.")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug may only contain lowercase letters, numbers, and hyphens."
    ),

  description: z
    .string()
    .trim()
    .max(300)
    .optional()
    .or(z.literal("")),

  isActive: z.boolean(),

 displayOrder: z.number().int().min(0),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;