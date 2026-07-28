import { z } from "zod";

export const settingsSchema = z.object({
  id: z.string().uuid(),

  site_name: z
    .string()
    .trim()
    .min(2, "Site name is required.")
    .max(150),

  logo_url: z
    .string()
    .url("Please enter a valid Logo URL.")
    .or(z.literal("")),

  favicon_url: z
    .string()
    .url("Please enter a valid Favicon URL.")
    .or(z.literal("")),

  default_meta_title: z
    .string()
    .trim()
    .max(60, "Maximum 60 characters."),

  default_meta_description: z
    .string()
    .trim()
    .max(160, "Maximum 160 characters."),

  contact_email: z
    .string()
    .email("Invalid email address.")
    .or(z.literal("")),

  contact_phone: z
    .string()
    .trim()
    .max(30)
    .or(z.literal("")),

  social_links: z.object({
    facebook: z.string().url().or(z.literal("")).optional(),
    instagram: z.string().url().or(z.literal("")).optional(),
    linkedin: z.string().url().or(z.literal("")).optional(),
    youtube: z.string().url().or(z.literal("")).optional(),
    twitter: z.string().url().or(z.literal("")).optional(),
  }),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;