import { z } from "zod";

export const blogStatusSchema = z.enum([
  "Draft",
  "Published",
  "Archived",
]);

export const blogSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters.")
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

  excerpt: z
    .string()
    .trim()
    .max(300, "Excerpt cannot exceed 300 characters.")
    .optional()
    .or(z.literal("")),

  content: z
    .string()
    .trim()
    .min(20, "Content must be at least 20 characters."),

  featuredImage: z
  .string()
  .url("Featured image must be a valid URL.")
  .or(z.literal(""))
  .optional(),

  categoryId: z
    .string()
    .uuid("Invalid category.")
    .optional()
    .nullable()
    .or(z.literal("")),

 

  status: blogStatusSchema,

  seoTitle: z
    .string()
    .trim()
    .max(60, "SEO title should not exceed 60 characters.")
    .optional()
    .or(z.literal("")),

  seoDescription: z
    .string()
    .trim()
    .max(160, "SEO description should not exceed 160 characters.")
    .optional()
    .or(z.literal("")),

  publishedAt: z
    .string()
    .datetime()
    .optional()
    .nullable()
    .or(z.literal("")),
});

export type BlogFormValues = z.infer<typeof blogSchema>;