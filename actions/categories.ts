"use server";

import { revalidatePath } from "next/cache";

import { categorySchema } from "@/features/categories/validation";
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/lib/categories/mutations";

import type { CategoryFormValues } from "@/features/categories/validation";

export async function createCategoryAction(
  values: CategoryFormValues
) {
  const validated = categorySchema.parse(values);

  const category = await createCategory(validated);

  revalidatePath("/admin/categories");

  return category;
}

export async function updateCategoryAction(
  id: string,
  values: CategoryFormValues
) {
  const validated = categorySchema.parse(values);

  const category = await updateCategory(id, validated);

  revalidatePath("/admin/categories");
  revalidatePath(`/admin/categories/${id}/edit`);

  return category;
}

export async function deleteCategoryAction(id: string) {
  await deleteCategory(id);

  revalidatePath("/admin/categories");
}