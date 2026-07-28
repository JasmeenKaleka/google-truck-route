import { createClient } from "@/lib/supabase/server";
import type { VideoCategory } from "@/types/video";

const PAGE_SIZE = 10;

export async function getVideoCategories(): Promise<VideoCategory[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("video_categories")
    .select("id, name")
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getVideos({
  search = "",
  page = 1,
}: {
  search?: string;
  page?: number;
}) {
  const supabase = await createClient();
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase
    .from("videos")
    .select(
      `
        *,
        category:video_categories(id, name),
        author:profiles(id, full_name)
      `,
      { count: "exact" }
    )
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .range(from, to);

  if (search.trim()) {
    query = query.or(
      `title.ilike.%${search}%,description.ilike.%${search}%`
    );
  }

  const { data, error, count } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return {
    videos: data ?? [],
    total: count ?? 0,
    pageSize: PAGE_SIZE,
  };
}

export async function getVideo(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("videos")
    .select(
      `
        *,
        category:video_categories(id, name),
        author:profiles(id, full_name)
      `
    )
    .eq("id", id)
    .is("deleted_at", null)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function countVideos() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("videos")
    .select("*", { count: "exact", head: true })
    .is("deleted_at", null);

  if (error) {
    throw new Error(error.message);
  }

  return count ?? 0;
}
