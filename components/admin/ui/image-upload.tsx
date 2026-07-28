"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Upload, X } from "lucide-react";

interface ImageUploadProps {
  value?: string;
  onChange?: (url: string) => void;
}

export default function ImageUpload({
  value = "",
  onChange,
}: ImageUploadProps) {
  const [preview, setPreview] = useState(value);

  useEffect(() => {
    setPreview(value);
  }, [value]);

  function handleChange(file: File | null) {
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);

    setPreview(objectUrl);

    onChange?.(objectUrl);
  }

  function handleRemove() {
    setPreview("");
    onChange?.("");
  }

  return (
    <div>
      {preview ? (
        <div className="relative overflow-hidden rounded-2xl border">
          <Image
            src={preview}
            alt="Featured Image Preview"
            width={1200}
            height={800}
            className="h-60 w-full object-cover"
            unoptimized
          />

          <button
  type="button"
  onClick={handleRemove}
  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-slate-100"
>
  <X
    size={20}
    className="text-slate-700"
    strokeWidth={2.5}
  />
</button>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-12 transition hover:border-orange-500 hover:bg-orange-50">
          <Upload
            size={34}
            className="mb-3 text-orange-500"
          />

          <p className="font-semibold">
            Upload Featured Image
          </p>

          <p className="mt-2 text-sm text-slate-500">
            PNG, JPG or WEBP
          </p>

          <input
            hidden
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleChange(e.target.files?.[0] ?? null)
            }
          />
        </label>
      )}
    </div>
  );
}