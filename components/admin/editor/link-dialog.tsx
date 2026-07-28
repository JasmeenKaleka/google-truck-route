"use client";

import { useEffect, useState } from "react";

import Button from "@/components/admin/ui/button";
import Dialog from "@/components/admin/ui/dialog";
import Input from "@/components/admin/ui/input";

export interface LinkDialogProps {
  open: boolean;
  initialValue?: string;
  onClose(): void;
  onSubmit(url: string): void;
}

export default function LinkDialog({
  open,
  initialValue = "",
  onClose,
  onSubmit,
}: LinkDialogProps) {
  const [url, setUrl] = useState(initialValue);

  useEffect(() => {
    if (open) {
      setUrl(initialValue);
    }
  }, [initialValue, open]);

  function handleSubmit() {
    const trimmed = url.trim();

    if (!trimmed) return;

    onSubmit(trimmed);

    setUrl("");
    onClose();
  }

  function handleCancel() {
    setUrl(initialValue);
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      title="Insert Link"
      description="Enter the URL you want to attach to the selected text."
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={handleSubmit}
          >
            Insert Link
          </Button>
        </>
      }
    >
      <Input
        autoFocus
        type="url"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
          }
        }}
      />
    </Dialog>
  );
}