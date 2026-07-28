import { createClient } from "@/lib/supabase/server";

import type { FAQFormValues } from "@/features/faq/validation";

export async function createFAQ(
  values: FAQFormValues
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("faq")
    .insert({
      question: values.question,
      answer: values.answer,
      display_order: values.display_order,
      is_active: values.is_active,
    });

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
  };
}

export async function updateFAQ(
  id: string,
  values: FAQFormValues
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("faq")
    .update({
      question: values.question,
      answer: values.answer,
      display_order: values.display_order,
      is_active: values.is_active,
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
  };
}

export async function deleteFAQ(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("faq")
    .update({
      deleted_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
  };
}