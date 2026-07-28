"use server";

import { revalidatePath } from "next/cache";

import { settingsSchema } from "@/features/settings/validation";
import { updateSiteSettings } from "@/lib/settings/mutations";

export async function updateSiteSettingsAction(values: unknown) {
  const validated = settingsSchema.parse(values);

  await updateSiteSettings(validated);

  revalidatePath("/admin/settings");
  revalidatePath("/");

  return {
    success: true,
  };
}