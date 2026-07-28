"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createResource, updateResource, deleteResource } from "@/lib/resources/mutations";
import type { ResourceFormValues } from "@/features/resources/validation";
import { createClient } from "@/lib/supabase/server";

export async function createResourceAction(values: ResourceFormValues) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("You must be signed in.");
  }

  await createResource(values, user.id);

  revalidatePath("/admin/resources");
  redirect("/admin/resources");
}

export async function updateResourceAction(
  id: string,
  values: ResourceFormValues
) {
  await updateResource(id, values);

  revalidatePath("/admin/resources");
  revalidatePath(`/admin/resources/${id}/edit`);

  redirect("/admin/resources");
}

export async function deleteResourceAction(id: string) {
  await deleteResource(id);

  revalidatePath("/admin/resources");

  return {
    success: true,
  };
}