"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, X } from "lucide-react";
import slugify from "slugify";

import {
  videoSchema,
  type VideoFormValues,
} from "@/features/videos/validation";
import {
  createVideoAction,
  updateVideoAction,
} from "@/actions/videos";
import Button from "@/components/admin/ui/button";
import Card from "@/components/admin/ui/card";
import FormField from "@/components/admin/ui/form-field";
import ImageUpload from "@/components/admin/ui/image-upload";
import Input from "@/components/admin/ui/input";
import Select from "@/components/admin/ui/select";
import Textarea from "@/components/admin/ui/textarea";
import type { VideoCategory } from "@/types/video";

interface VideoFormProps {
  mode?: "create" | "edit";
  videoId?: string;
  initialValues?: Partial<VideoFormValues>;
  categories: VideoCategory[];
}

function toDateTimeLocal(value?: string | null) {
  if (!value) return "";

  return value.slice(0, 16);
}

export default function VideoForm({
  mode = "create",
  videoId,
  initialValues,
  categories,
}: VideoFormProps) {
  const [slugEdited, setSlugEdited] = useState(Boolean(initialValues?.slug));
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const form = useForm<VideoFormValues>({
    resolver: zodResolver(videoSchema),
    defaultValues: {
      title: initialValues?.title ?? "",
      slug: initialValues?.slug ?? "",
      description: initialValues?.description ?? "",
      featuredImage: initialValues?.featuredImage ?? "",
      videoUrl: initialValues?.videoUrl ?? "",
      categoryId: initialValues?.categoryId ?? "",
      featured: initialValues?.featured ?? false,
      status: initialValues?.status ?? "Draft",
      metaTitle: initialValues?.metaTitle ?? "",
      metaDescription: initialValues?.metaDescription ?? "",
      publishedAt: toDateTimeLocal(initialValues?.publishedAt),
    },
  });

  const title = useWatch({
    control: form.control,
    name: "title",
  });
  const featuredImage = useWatch({
    control: form.control,
    name: "featuredImage",
  });

  useEffect(() => {
    if (slugEdited) return;

    form.setValue(
      "slug",
      slugify(title || "", {
        lower: true,
        strict: true,
        trim: true,
      }),
      { shouldValidate: true }
    );
  }, [form, slugEdited, title]);

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => clearTimeout(timeout);
  }, [toast]);

  async function onSubmit(values: VideoFormValues) {
    try {
      if (mode === "edit") {
        if (!videoId) throw new Error("Video ID is required.");

        await updateVideoAction(videoId, values);
      } else {
        await createVideoAction(values);
        form.reset();
        setSlugEdited(false);
      }

      setToast({
        message:
          mode === "edit"
            ? "Video updated successfully."
            : "Video created successfully.",
        type: "success",
      });
    } catch (error) {
      console.error(error);
      setToast({
        message:
          mode === "edit"
            ? "Failed to update video."
            : "Failed to create video.",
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
            toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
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
          <div className="space-y-8 xl:col-span-2">
            <Card className="p-8">
              <h2 className="mb-6 text-xl font-bold text-slate-900">
                Video Details
              </h2>

              <div className="space-y-5">
                <FormField
                  label="Title"
                  required
                  error={form.formState.errors.title?.message}
                >
                  <Input
                    placeholder="Enter video title"
                    {...form.register("title")}
                  />
                </FormField>

                <FormField
                  label="Slug"
                  required
                  error={form.formState.errors.slug?.message}
                >
                  <Input
                    placeholder="video-slug"
                    {...form.register("slug", {
                      onChange: () => setSlugEdited(true),
                    })}
                  />
                </FormField>

                <FormField
                  label="Video URL"
                  required
                  error={form.formState.errors.videoUrl?.message}
                >
                  <Input
                    placeholder="https://www.youtube.com/watch?v=..."
                    {...form.register("videoUrl")}
                  />
                </FormField>

                <FormField
                  label="Description"
                  error={form.formState.errors.description?.message}
                >
                  <Textarea
                    rows={6}
                    placeholder="Video description..."
                    {...form.register("description")}
                  />
                </FormField>
              </div>
            </Card>

            <Card className="p-8">
              <h2 className="mb-6 text-xl font-bold text-slate-900">
                SEO
              </h2>

              <div className="space-y-5">
                <FormField
                  label="Meta Title"
                  error={form.formState.errors.metaTitle?.message}
                >
                  <Input {...form.register("metaTitle")} />
                </FormField>

                <FormField
                  label="Meta Description"
                  error={form.formState.errors.metaDescription?.message}
                >
                  <Textarea
                    rows={4}
                    {...form.register("metaDescription")}
                  />
                </FormField>
              </div>
            </Card>
          </div>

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
                  {mode === "edit" ? "Update Video" : "Save Video"}
                </Button>

                <Link
                  href="/admin/videos"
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
                Featured Image
              </h2>

              <ImageUpload
                value={featuredImage}
                onChange={(url) =>
                  form.setValue("featuredImage", url, {
                    shouldValidate: true,
                  })
                }
              />
            </Card>

            <Card className="p-8">
              <h2 className="mb-5 text-xl font-bold text-slate-900">
                Settings
              </h2>

              <div className="space-y-5">
                <FormField
                  label="Category"
                  required
                  error={form.formState.errors.categoryId?.message}
                >
                  <Select {...form.register("categoryId")}>
                    <option value="">Select Category</option>

                    {categories.map((category) => (
                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.name}
                      </option>
                    ))}
                  </Select>
                </FormField>

                <FormField
                  label="Status"
                  error={form.formState.errors.status?.message}
                >
                  <Select {...form.register("status")}>
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                    <option value="Archived">Archived</option>
                  </Select>
                </FormField>

                <FormField
                  label="Publish Date"
                  error={form.formState.errors.publishedAt?.message}
                >
                  <Input
                    type="datetime-local"
                    {...form.register("publishedAt")}
                  />
                </FormField>

                <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-orange-600"
                    {...form.register("featured")}
                  />
                  Featured
                </label>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </>
  );
}
