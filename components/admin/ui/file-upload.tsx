"use client";

import { Upload } from "lucide-react";

interface FileUploadProps {
  accept?: string;
  onChange?: (file: File | null) => void;
}

export default function FileUpload({
  accept,
  onChange,
}: FileUploadProps) {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 transition hover:border-orange-500 hover:bg-orange-50">

      <Upload
        size={32}
        className="mb-3 text-orange-500"
      />

      <p className="font-medium">
        Click to upload
      </p>

      <p className="mt-1 text-sm text-slate-500">
        Drag & Drop supported
      </p>

      <input
        hidden
        type="file"
        accept={accept}
        onChange={(e) =>
          onChange?.(e.target.files?.[0] ?? null)
        }
      />
    </label>
  );
}