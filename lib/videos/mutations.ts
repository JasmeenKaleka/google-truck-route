import { createHash } from "crypto";

import { createClient } from "@/lib/supabase/server";
import type { VideoFormValues } from "@/features/videos/validation";

function getVideoId(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "");
    }

    if (parsed.hostname.includes("youtube.com")) {
      return parsed.searchParams.get("v") ?? parsed.pathname.split("/").pop();
    }
  } catch {
    return null;
  }

  return createHash("sha256").update(url).digest("hex").slice(0, 24);
}

function normalizePublishedAt(values: VideoFormValues) {
  if (values.status !== "Published") return null;

  return values.publishedAt
    ? new Date(values.publishedAt).toISOString()
    : new Date().toISOString();
}

export async function createVideo(
  values: VideoFormValues,
  authorId: string
) {
  const supabase = await createClient();
  const videoId = getVideoId(values.videoUrl);

  if (!videoId) {
    throw new Error("Unable to read video ID.");
  }

  const { data, error } = await supabase
    .from("videos")
    .insert({
      title: values.title,
      slug: values.slug,
      description: values.description || null,
      youtube_url: values.videoUrl,
      youtube_video_id: videoId,
      thumbnail_url: values.featuredImage || null,
      category_id: values.categoryId,
      featured: values.featured,
      status: values.status,
      meta_title: values.metaTitle || null,
      meta_description: values.metaDescription || null,
      published_at: normalizePublishedAt(values),
      author_id: authorId,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function updateVideo(
  id: string,
  values: VideoFormValues
) {
  const supabase = await createClient();
  const videoId = getVideoId(values.videoUrl);

  if (!videoId) {
    throw new Error("Unable to read video ID.");
  }

  const { data, error } = await supabase
    .from("videos")
    .update({
      title: values.title,
      slug: values.slug,
      description: values.description || null,
      youtube_url: values.videoUrl,
      youtube_video_id: videoId,
      thumbnail_url: values.featuredImage || null,
      category_id: values.categoryId,
      featured: values.featured,
      status: values.status,
      meta_title: values.metaTitle || null,
      meta_description: values.metaDescription || null,
      published_at: normalizePublishedAt(values),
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

export async function deleteVideo(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("videos")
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
