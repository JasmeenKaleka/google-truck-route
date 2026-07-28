"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import { deleteFAQAction } from "@/app/admin/faq/actions/faq";

import Button from "@/components/admin/ui/button";
import Dialog from "@/components/admin/ui/dialog";

interface DeleteFAQDialogProps {
  id: string;
  question: string;
}

export default function DeleteFAQDialog({
  id,
  question,
}: DeleteFAQDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    try {
      setLoading(true);

      await deleteFAQAction(id);

      window.location.reload();
    } catch (error) {
      console.error(error);

      alert("Failed to delete FAQ.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setOpen(true)}
        aria-label="Delete FAQ"
      >
        <Trash2 size={16} />
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete FAQ"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete{" "}
            <strong>{question}</strong>?
          </p>

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button
              variant="danger"
              loading={loading}
              onClick={handleDelete}
            >
              Delete
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}