import { createClient } from "@/lib/supabase/server";

const PAGE_SIZE = 10;

export async function getFAQs({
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
    .from("faq")
    .select("*", { count: "exact" })
    .is("deleted_at", null)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (search.trim()) {
    query = query.or(
      `question.ilike.%${search}%,answer.ilike.%${search}%`
    );
  }

  const { data, error, count } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return {
    faqs: data ?? [],
    total: count ?? 0,
    pageSize: PAGE_SIZE,
  };
}

export async function getFAQ(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("faq")
    .select("*")
    .eq("id", id)
    .is("deleted_at", null)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function countFAQs() {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("faq")
    .select("*", {
      count: "exact",
      head: true,
    })
    .is("deleted_at", null);

  if (error) {
    throw new Error(error.message);
  }

  return count ?? 0;
}