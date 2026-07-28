import { createClient } from "@/lib/supabase/server";
import type { ResourceFormValues } from "@/features/resources/validation";

function getFileUrl(values: ResourceFormValues) {
  return values.fileUrl || values.externalLink;
}

function getFileType(values: ResourceFormValues) {
  const url = getFileUrl(values);

  if (!url) return null;

  return url.split("?")[0]?.split(".").pop()?.toLowerCase() ?? null;
}

export async function createResource(
  values: ResourceFormValues,
  authorId: string
) {
  const supabase = await createClient();
  const fileUrl = getFileUrl(values);

  if (!fileUrl) {
    throw new Error("A file URL or external link is required.");
  }

  const { data, error } = await supabase
    .from("resources")
    .insert({
      title: values.title,
      slug: values.slug,
      description: values.description || null,
      file_url: fileUrl,
      file_type: getFileType(values),
      thumbnail_url: values.thumbnail || null,
      category_id: values.categoryId,
      featured: values.featured,
      status: values.status,
      meta_title: values.metaTitle || null,
      meta_description: values.metaDescription || null,
      published_at:
        values.status === "Published" ? new Date().toISOString() : null,
      author_id: authorId,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function updateResource(
  id: string,
  values: ResourceFormValues
) {
  const supabase = await createClient();
  const fileUrl = getFileUrl(values);

  if (!fileUrl) {
    throw new Error("A file URL or external link is required.");
  }

  const { data, error } = await supabase
    .from("resources")
    .update({
      title: values.title,
      slug: values.slug,
      description: values.description || null,
      file_url: fileUrl,
      file_type: getFileType(values),
      thumbnail_url: values.thumbnail || null,
      category_id: values.categoryId,
      featured: values.featured,
      status: values.status,
      meta_title: values.metaTitle || null,
      meta_description: values.metaDescription || null,
      published_at:
        values.status === "Published" ? new Date().toISOString() : null,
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

export async function deleteResource(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("resources")
    .update({
      deleted_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return {
  success: true,
};
}
