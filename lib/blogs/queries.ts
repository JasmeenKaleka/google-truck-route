import { createClient } from "@/lib/supabase/server";

export async function getBlogs() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(`
      *,
      category:blog_categories(id, name),
      author:profiles(id, full_name)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getBlog(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(`
      *,
      category:blog_categories(id, name),
      author:profiles(id, full_name)
    `)
    .eq("id", id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getBlogBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(`
      *,
      category:blog_categories(id, name),
      author:profiles(id, full_name)
    `)
    .eq("slug", slug)
    .eq("status", "Published")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getPublishedBlogs() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(`
      *,
      category:blog_categories(id, name),
      author:profiles(id, full_name)
    `)
    .eq("status", "Published")
    .order("published_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function searchBlogs(search: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(`
      *,
      category:blog_categories(id, name),
      author:profiles(id, full_name)
    `)
    .or(`title.ilike.%${search}%,excerpt.ilike.%${search}%`)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function countBlogs() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("blogs")
    .select("*", {
      count: "exact",
      head: true,
    });

  if (error) {
    throw new Error(error.message);
  }

  return count ?? 0;
}