import { createClient } from "@/lib/supabase/server";
import type { ResourceCategory } from "@/types/resource";

const PAGE_SIZE = 10;

export async function getResourceCategories(): Promise<ResourceCategory[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("resource_categories")
    .select("id, name")
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function getResources({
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
    .from("resources")
    .select(
      `
        *,
        category:resource_categories(id, name),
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
    resources: data ?? [],
    total: count ?? 0,
    pageSize: PAGE_SIZE,
  };
}

export async function getResource(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("resources")
    .select(
      `
        *,
        category:resource_categories(id, name),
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

export async function countResources() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("resources")
    .select("*", { count: "exact", head: true })
    .is("deleted_at", null);

  if (error) {
    throw new Error(error.message);
  }

  return count ?? 0;
}
