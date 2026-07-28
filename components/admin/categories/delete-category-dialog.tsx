"use client";

import { useTransition } from "react";

import { deleteCategoryAction } from "@/actions/categories";

interface DeleteCategoryDialogProps {
  id: string;
  name: string;
}

export default function DeleteCategoryDialog({
  id,
  name,
}: DeleteCategoryDialogProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${name}"?`
    );

    if (!confirmed) return;

    startTransition(async () => {
      try {
        await deleteCategoryAction(id);

        alert("Category deleted.");
      } catch (error) {
        console.error(error);

        alert("Unable to delete category.");
      }
    });
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-red-600 hover:text-red-700"
    >
      Delete
    </button>
  );
}