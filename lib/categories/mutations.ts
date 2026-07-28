import { createClient } from "@/lib/supabase/server";
import type { CategoryFormValues } from "@/features/categories/validation";

export async function createCategory(
  values: CategoryFormValues
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blog_categories")
    .insert({
      name: values.name,
      slug: values.slug,
      description: values.description || null,
      is_active: values.isActive,
      display_order: values.displayOrder,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function updateCategory(
  id: string,
  values: CategoryFormValues
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blog_categories")
    .update({
      name: values.name,
      slug: values.slug,
      description: values.description || null,
      is_active: values.isActive,
      display_order: values.displayOrder,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("blog_categories")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return true;
}