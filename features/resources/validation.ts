import { z } from "zod";

export const resourceStatusSchema = z.enum([
  "Draft",
  "Published",
  "Archived",
]);

export const resourceSchema = z
  .object({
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
    thumbnail: z
      .string()
      .url("Thumbnail must be a valid URL.")
      .optional()
      .or(z.literal("")),
    fileUrl: z
      .string()
      .url("File URL must be valid.")
      .optional()
      .or(z.literal("")),
    externalLink: z
      .string()
      .url("External link must be valid.")
      .optional()
      .or(z.literal("")),
    categoryId: z.string().uuid("Select a valid category."),
    featured: z.boolean(),
    status: resourceStatusSchema,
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
  })
  .refine((values) => values.fileUrl || values.externalLink, {
    message: "Provide a file URL or external link.",
    path: ["fileUrl"],
  });

export type ResourceFormValues = z.infer<typeof resourceSchema>;
