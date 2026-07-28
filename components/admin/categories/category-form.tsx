"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";


import {
  categorySchema,
  type CategoryFormValues,
} from "@/features/categories/validation";

import {
  createCategoryAction,
  updateCategoryAction,
} from "@/actions/categories";

interface CategoryFormProps {
  mode: "create" | "edit";
  initialValues?: Partial<CategoryFormValues>;
  categoryId?: string;
}

export default function CategoryForm({
  mode,
  initialValues,
  categoryId,
}: CategoryFormProps) {
  const [isPending, startTransition] = useTransition();



const form = useForm<CategoryFormValues>({
  resolver: zodResolver(categorySchema),
  defaultValues: {
    name: initialValues?.name ?? "",
    slug: initialValues?.slug ?? "",
    description: initialValues?.description ?? "",
    isActive: initialValues?.isActive ?? true,
    displayOrder: initialValues?.displayOrder ?? 0,
  },
});
   

  function onSubmit(values: CategoryFormValues) {
    startTransition(async () => {
      try {
        if (mode === "create") {
          await createCategoryAction(values);
          alert("Category created successfully.");
          form.reset();
        } else if (categoryId) {
          await updateCategoryAction(categoryId, values);
          alert("Category updated successfully.");
        }
      } catch (error) {
        console.error(error);
        alert("Something went wrong.");
      }
    });
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-8"
    >
      <div className="rounded-2xl border bg-white p-8 shadow-sm">
        <h2 className="mb-6 text-2xl font-semibold">
          Category Details
        </h2>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Name
            </label>

            <input
              {...form.register("name")}
              className="w-full rounded-lg border px-4 py-3"
            />

            <p className="mt-1 text-sm text-red-600">
              {form.formState.errors.name?.message}
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Slug
            </label>

            <input
              {...form.register("slug")}
              className="w-full rounded-lg border px-4 py-3"
            />

            <p className="mt-1 text-sm text-red-600">
              {form.formState.errors.slug?.message}
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              rows={4}
              {...form.register("description")}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Display Order
            </label>

            <input
              type="number"
              {...form.register("displayOrder", {
                valueAsNumber: true,
              })}
              className="w-40 rounded-lg border px-4 py-3"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              {...form.register("isActive")}
            />

            <span>Active</span>
          </div>
        </div>
      </div>

      <button
        disabled={isPending}
        className="rounded-xl bg-orange-500 px-8 py-3 font-medium text-white hover:bg-orange-600 disabled:opacity-60"
      >
        {isPending
          ? "Saving..."
          : mode === "create"
          ? "Create Category"
          : "Update Category"}
      </button>
    </form>
  );
}