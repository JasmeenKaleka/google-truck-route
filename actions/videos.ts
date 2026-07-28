"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import {
  createVideo,
  deleteVideo,
  updateVideo,
} from "@/lib/videos/mutations";
import {
  videoSchema,
  type VideoFormValues,
} from "@/features/videos/validation";

async function requireUserId() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  return user.id;
}

export async function createVideoAction(values: VideoFormValues) {
  const userId = await requireUserId();
  const validated = videoSchema.parse(values);
  const video = await createVideo(validated, userId);

  revalidatePath("/admin/videos");
  revalidatePath("/videos");

  return video;
}

export async function updateVideoAction(
  id: string,
  values: VideoFormValues
) {
  await requireUserId();
  const validated = videoSchema.parse(values);
  const video = await updateVideo(id, validated);

  revalidatePath("/admin/videos");
  revalidatePath(`/admin/videos/${id}/edit`);
  revalidatePath("/videos");

  return video;
}

export async function deleteVideoAction(id: string) {
  await requireUserId();
  await deleteVideo(id);

  revalidatePath("/admin/videos");
  revalidatePath("/videos");
}
