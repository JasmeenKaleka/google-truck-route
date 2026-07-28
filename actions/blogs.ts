"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

import { blogSchema } from "@/features/blogs/validation";

import {
  archiveBlog,
  createBlog,
  deleteBlog,
  publishBlog,
  updateBlog,
} from "@/lib/blogs/mutations";

import type { BlogFormValues } from "@/features/blogs/validation";

export async function createBlogAction(values: BlogFormValues) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const validated = blogSchema.parse(values);

  const blog = await createBlog(validated, user.id);

  revalidatePath("/admin/blogs");
  revalidatePath("/blogs");

  return blog;
}

export async function updateBlogAction(
  id: string,
  values: BlogFormValues
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const validated = blogSchema.parse(values);

  const blog = await updateBlog(id, validated);

  revalidatePath("/admin/blogs");
  revalidatePath(`/admin/blogs/${id}/edit`);
  revalidatePath(`/blogs/${validated.slug}`);
  revalidatePath("/blogs");

  return blog;
}

export async function deleteBlogAction(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  await deleteBlog(id);

  revalidatePath("/admin/blogs");
  revalidatePath("/blogs");
}

export async function publishBlogAction(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const blog = await publishBlog(id);

  revalidatePath("/admin/blogs");
  revalidatePath("/blogs");

  return blog;
}

export async function archiveBlogAction(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const blog = await archiveBlog(id);

  revalidatePath("/admin/blogs");
  revalidatePath("/blogs");

  return blog;
}