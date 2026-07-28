"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, X } from "lucide-react";

import {
  faqSchema,
  type FAQFormValues,
} from "@/features/faq/validation";

import {
  createFAQAction,
  updateFAQAction,
} from "@/app/admin/faq/actions/faq";

import type { FAQ } from "@/types/faq";

import Button from "@/components/admin/ui/button";
import Card from "@/components/admin/ui/card";
import FormField from "@/components/admin/ui/form-field";
import Input from "@/components/admin/ui/input";
import Textarea from "@/components/admin/ui/textarea";

interface FAQFormProps {
  faq?: FAQ;
}

export default function FAQForm({
  faq,
}: FAQFormProps) {
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const form = useForm<FAQFormValues>({
    resolver: zodResolver(faqSchema),

    defaultValues: {
      question: faq?.question ?? "",
      answer: faq?.answer ?? "",
      display_order: faq?.display_order ?? 1,
      is_active: faq?.is_active ?? true,
    },
  });

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => clearTimeout(timeout);
  }, [toast]);

  async function onSubmit(
    values: FAQFormValues
  ) {
    try {
      if (faq) {
        await updateFAQAction(
          faq.id,
          values
        );
      } else {
        await createFAQAction(values);

        form.reset();
      }

      setToast({
        message: faq
          ? "FAQ updated successfully."
          : "FAQ created successfully.",
        type: "success",
      });
    } catch (error) {
      console.error(error);

      setToast({
        message: faq
          ? "Failed to update FAQ."
          : "Failed to create FAQ.",
        type: "error",
      });
    }
  }
  return (
  <>
    {toast && (
      <div
        role={toast.type === "error" ? "alert" : "status"}
        className={`fixed right-6 top-6 z-50 rounded-md px-4 py-3 text-sm font-medium text-white shadow-lg ${
          toast.type === "success"
            ? "bg-emerald-600"
            : "bg-red-600"
        }`}
      >
        {toast.message}
      </div>
    )}

    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-8"
    >
      <div className="grid gap-8 xl:grid-cols-3">

        {/* Left Column */}
        <div className="space-y-8 xl:col-span-2">

          <Card className="p-8">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              FAQ Details
            </h2>

            <div className="space-y-5">

              <FormField
                label="Question"
                required
                error={form.formState.errors.question?.message}
              >
                <Input
                  placeholder="Enter FAQ question"
                  {...form.register("question")}
                />
              </FormField>

              <FormField
                label="Answer"
                required
                error={form.formState.errors.answer?.message}
              >
                <Textarea
                  rows={8}
                  placeholder="Write the answer..."
                  {...form.register("answer")}
                />
              </FormField>

            </div>
          </Card>

        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">

          <Card className="p-8">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Publish
            </h2>

            <div className="space-y-4">

              <Button
                type="submit"
                loading={form.formState.isSubmitting}
                className="w-full"
                leftIcon={<Save size={18} />}
              >
                {faq
                  ? "Update FAQ"
                  : "Save FAQ"}
              </Button>

              <Link
                href="/admin/faq"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                <X
                  size={18}
                  className="text-slate-700"
                />

                <span className="text-slate-700">
                  Cancel
                </span>
              </Link>

            </div>
          </Card>

          <Card className="p-8">
            <h2 className="mb-5 text-xl font-bold text-slate-900">
              Settings
            </h2>

            <div className="space-y-5">

              <FormField
                label="Display Order"
                error={
                  form.formState.errors
                    .display_order?.message
                }
              >
                <Input
                  type="number"
                  {...form.register(
                    "display_order"
                  )}
                />
              </FormField>

              <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-orange-600"
                  {...form.register("is_active")}
                />

                Active FAQ
              </label>

            </div>
          </Card>

        </div>
      </div>
    </form>
  </>
);
}