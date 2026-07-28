"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import { deleteResourceAction } from "@/app/admin/resources/actions/resources";
import Button from "@/components/admin/ui/button";
import Dialog from "@/components/admin/ui/dialog";

interface DeleteResourceDialogProps {
  id: string;
  title: string;
}

export default function DeleteResourceDialog({
  id,
  title,
}: DeleteResourceDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    try {
      setLoading(true);

      await deleteResourceAction(id);

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to delete resource.");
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
        aria-label="Delete Resource"
      >
        <Trash2 size={16} />
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete Resource"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete{" "}
            <strong>{title}</strong>?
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