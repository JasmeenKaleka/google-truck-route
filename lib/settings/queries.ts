import { createClient } from "@/lib/supabase/server";

import type { SiteSettings } from "@/types/settings";

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .order("created_at", { ascending: true })
    .limit(1)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return {
  ...data,
  logo_url: data.logo_url ?? "",
  favicon_url: data.favicon_url ?? "",
  default_meta_title: data.default_meta_title ?? "",
  default_meta_description:
    data.default_meta_description ?? "",
  contact_email: data.contact_email ?? "",
  contact_phone: data.contact_phone ?? "",
  social_links: data.social_links ?? {},
};
}