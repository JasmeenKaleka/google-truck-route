import { createClient } from "@/lib/supabase/server";
import type { DashboardStats } from "./types";

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();

  const [
    blogs,
    videos,
    resources,
    faqs,
  ] = await Promise.all([
    supabase
      .from("blogs")
      .select("*", { count: "exact", head: true })
      .is("deleted_at", null),

    supabase
      .from("videos")
      .select("*", { count: "exact", head: true })
      .is("deleted_at", null),

    supabase
      .from("resources")
      .select("*", { count: "exact", head: true })
      .is("deleted_at", null),

    supabase
      .from("faq")
      .select("*", { count: "exact", head: true })
      .is("deleted_at", null),
  ]);

  return {
    blogs: blogs.count ?? 0,
    videos: videos.count ?? 0,
    resources: resources.count ?? 0,
    faqs: faqs.count ?? 0,
  };
}