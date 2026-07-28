import { z } from "zod";

export const videoStatusSchema = z.enum([
  "Draft",
  "Published",
  "Archived",
]);

export const videoSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(150, "Title cannot exceed 150 characters."),
  slug: z
    .string()
    .trim()
    .min(3, "Slug must be at least 3 characters.")
    .max(160, "Slug cannot exceed 160 characters.")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug may only contain lowercase letters, numbers, and hyphens."
    ),
  description: z
    .string()
    .trim()
    .max(1000, "Description cannot exceed 1000 characters.")
    .optional()
    .or(z.literal("")),
  featuredImage: z
    .string()
    .url("Featured image must be a valid URL.")
    .optional()
    .or(z.literal("")),
  videoUrl: z
    .string()
    .trim()
    .url("Video URL must be valid."),
  categoryId: z
    .string()
    .uuid("Select a valid category."),
  featured: z.boolean(),
  status: videoStatusSchema,
  metaTitle: z
    .string()
    .trim()
    .max(60, "Meta title should not exceed 60 characters.")
    .optional()
    .or(z.literal("")),
  metaDescription: z
    .string()
    .trim()
    .max(160, "Meta description should not exceed 160 characters.")
    .optional()
    .or(z.literal("")),
  publishedAt: z
    .string()
    .optional()
    .nullable()
    .or(z.literal("")),
});

export type VideoFormValues = z.infer<typeof videoSchema>;
