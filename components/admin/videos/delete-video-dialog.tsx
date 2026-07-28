"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";

import { deleteVideoAction } from "@/actions/videos";
import Button from "@/components/admin/ui/button";

interface DeleteVideoDialogProps {
  id: string;
  title: string;
}

export default function DeleteVideoDialog({
  id,
  title,
}: DeleteVideoDialogProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!window.confirm(`Delete "${title}"?`)) return;

    startTransition(async () => {
      try {
        await deleteVideoAction(id);
window.location.reload();
      } catch (error) {
        console.error(error);
        window.alert("Unable to delete video.");
      }
    });
  }

  return (
    <Button
      variant="danger"
      size="sm"
      loading={isPending}
      aria-label="Delete Video"
      onClick={handleDelete}
    >
      <Trash2 size={16} />
    </Button>
  );
}
