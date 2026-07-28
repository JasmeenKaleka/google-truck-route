import { createClient } from "@/lib/supabase/server";
import { BlogFormValues } from "@/features/blogs/validation";

export async function createBlog(
  values: BlogFormValues,
  authorId: string
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .insert({
      title: values.title,
      slug: values.slug,
      excerpt: values.excerpt || null,
      content: values.content,
      featured_image: values.featuredImage || null,
      category_id: values.categoryId || null,
      status: values.status,
      meta_title: values.seoTitle || null,
meta_description: values.seoDescription || null,
      published_at:
        values.status === "Published"
          ? values.publishedAt ?? new Date().toISOString()
          : null,
      author_id: authorId,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function updateBlog(
  id: string,
  values: BlogFormValues
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .update({
      title: values.title,
      slug: values.slug,
      excerpt: values.excerpt || null,
      content: values.content,
      featured_image: values.featuredImage || null,
      category_id: values.categoryId || null,
      status: values.status,
      meta_title: values.seoTitle || null,
meta_description: values.seoDescription || null,
      published_at:
        values.status === "Published"
          ? values.publishedAt ?? new Date().toISOString()
          : null,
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

export async function deleteBlog(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("blogs")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return true;
}

export async function publishBlog(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .update({
      status: "Published",
      published_at: new Date().toISOString(),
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

export async function archiveBlog(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .update({
      status: "Archived",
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