"use server";

import { revalidatePath } from "next/cache";

import {
  faqSchema,
  type FAQFormValues,
} from "@/features/faq/validation";

import {
  createFAQ,
  updateFAQ,
  deleteFAQ,
} from "@/lib/faq/mutations";

export async function createFAQAction(
  values: FAQFormValues
) {
  const validated = faqSchema.parse(values);

  await createFAQ(validated);

  revalidatePath("/admin/faq");

  return {
    success: true,
  };
}

export async function updateFAQAction(
  id: string,
  values: FAQFormValues
) {
  const validated = faqSchema.parse(values);

  await updateFAQ(id, validated);

  revalidatePath("/admin/faq");

  return {
    success: true,
  };
}

export async function deleteFAQAction(
  id: string
) {
  await deleteFAQ(id);

  revalidatePath("/admin/faq");

  return {
    success: true,
  };
}