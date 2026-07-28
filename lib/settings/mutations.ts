import { createClient } from "@/lib/supabase/server";

import type { SiteSettings } from "@/types/settings";

type UpdateSiteSettingsInput = Omit<
  SiteSettings,
  "created_at" | "updated_at"
>;

export async function updateSiteSettings(
  values: UpdateSiteSettingsInput
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("site_settings")
    .update({
      site_name: values.site_name,
      logo_url: values.logo_url,
      favicon_url: values.favicon_url,
      default_meta_title: values.default_meta_title,
      default_meta_description: values.default_meta_description,
      contact_email: values.contact_email,
      contact_phone: values.contact_phone,
      social_links: values.social_links,
    })
    .eq("id", values.id);

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
  };
}