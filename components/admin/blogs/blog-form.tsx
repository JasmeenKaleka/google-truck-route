"use client";

import { useEffect, useState } from "react";
import slugify from "slugify";
import RichTextEditor from "@/components/admin/editor/rich-text-editor";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, Save } from "lucide-react";

import {
  blogSchema,
  type BlogFormValues,
} from "@/features/blogs/validation";

import {
  createBlogAction,
  updateBlogAction,
} from "@/actions/blogs";

import Button from "@/components/admin/ui/button";
import Card from "@/components/admin/ui/card";
import FormField from "@/components/admin/ui/form-field";
import ImageUpload from "@/components/admin/ui/image-upload";
import Input from "@/components/admin/ui/input";
import Select from "@/components/admin/ui/select";
import Textarea from "@/components/admin/ui/textarea";

interface BlogCategory {
  id: string;
  name: string;
}

interface BlogFormProps {
  mode?: "create" | "edit";
  initialValues?: Partial<BlogFormValues>;
  blogId?: string;
  categories: BlogCategory[];
}



export default function BlogForm({
  mode = "create",
  initialValues,
  blogId,
  categories,
}: BlogFormProps) {
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(blogSchema),

    defaultValues: {
      title: initialValues?.title ?? "",
      slug: initialValues?.slug ?? "",
      excerpt: initialValues?.excerpt ?? "",
      content: initialValues?.content ?? "",
      featuredImage: initialValues?.featuredImage ?? "",
      categoryId: initialValues?.categoryId ?? "",
      status: initialValues?.status ?? "Draft",
      seoTitle: initialValues?.seoTitle ?? "",
      seoDescription: initialValues?.seoDescription ?? "",
      publishedAt: initialValues?.publishedAt ?? "",
    },
  });
 function handlePreview() {
  const values = form.getValues();

  localStorage.setItem(
    "blog-preview",
    JSON.stringify(values)
  );

  window.open(
    "/admin/blogs/preview",
    "_blank",
    "noopener,noreferrer"
  );
}
  const [slugEdited, setSlugEdited] = useState(Boolean(initialValues?.slug));

  const title = useWatch({
    control: form.control,
    name: "title",
  });
  const content = useWatch({
    control: form.control,
    name: "content",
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
      {
        shouldValidate: true,
      }
    );
  }, [title, form, slugEdited]);

  function showToast(message: string, type: "success" | "error") {
    setToast({ message, type });
  }

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => clearTimeout(timeout);
  }, [toast]);

  const onSubmit = async (values: BlogFormValues) => {
    try {
      if (mode === "edit") {
        if (!blogId) {
          throw new Error("Blog ID is required.");
        }

        await updateBlogAction(blogId, values);
      } else {
        await createBlogAction(values);
      }

      setSlugEdited(false);

      if (mode === "create") {
        form.reset();
      }

      showToast(
        mode === "edit"
          ? "Blog updated successfully."
          : "Blog created successfully.",
        "success"
      );
    } catch (error) {
      console.error(error);

      showToast(
        mode === "edit"
          ? "Failed to update blog."
          : "Failed to create blog.",
        "error"
      );
    }
  };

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
        {/* Left Side */}
        <div className="space-y-8 xl:col-span-2">

          {/* Blog Content */}
          <Card className="p-8">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Blog Content
            </h2>

            <div className="space-y-5">

              <FormField
                label="Title"
                required
                error={form.formState.errors.title?.message}
              >
                <Input
                  placeholder="Enter blog title"
                  {...form.register("title")}
                />
              </FormField>

              <FormField
                label="Slug"
                error={form.formState.errors.slug?.message}
              >
                <div className="flex gap-2">
                  <Input
                    className="flex-1"
                    placeholder="blog-slug"
                    {...form.register("slug", {
                      onChange: () => {
                        setSlugEdited(true);
                      },
                    })}
                  />

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSlugEdited(false);

                      form.setValue(
                        "slug",
                        slugify(form.getValues("title"), {
                          lower: true,
                          strict: true,
                          trim: true,
                        }),
                        {
                          shouldValidate: true,
                        }
                      );
                    }}
                  >
                    Regenerate
                  </Button>
                </div>
              </FormField>

              <FormField
                label="Excerpt"
                error={form.formState.errors.excerpt?.message}
              >
                <Textarea
                  rows={4}
                  placeholder="Short description..."
                  {...form.register("excerpt")}
                />
              </FormField>
            </div>
          </Card>
                    {/* Blog Body */}
          <Card className="p-8">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Blog Body
            </h2>

            <FormField
  label="Content"
  required
  error={form.formState.errors.content?.message}
>
  <RichTextEditor
    value={content ?? ""}
    onChange={(value) =>
      form.setValue("content", value, {
        shouldValidate: true,
      })
    }
  />
</FormField>
          </Card>

          {/* SEO */}
          <Card className="p-8">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              SEO
            </h2>

            <div className="space-y-5">
              <FormField
                label="SEO Title"
                error={form.formState.errors.seoTitle?.message}
              >
                <Input
                  placeholder="SEO title..."
                  {...form.register("seoTitle")}
                />
              </FormField>

              <FormField
                label="Meta Description"
                error={form.formState.errors.seoDescription?.message}
              >
                <Textarea
                  rows={4}
                  placeholder="Meta description..."
                  {...form.register("seoDescription")}
                />
              </FormField>
            </div>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">

          {/* Publish */}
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
                {mode === "edit" ? "Update Blog" : "Save Draft"}
              </Button>

              <Button
  type="button"
  variant="outline"
  className="w-full"
  leftIcon={<Eye size={18} />}
  onClick={handlePreview}
>
  Preview
</Button>
            </div>
          </Card>

          {/* Featured Image */}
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

          {/* Category */}
          <Card className="p-8">
            <h2 className="mb-5 text-xl font-bold text-slate-900">
              Category
            </h2>

            <FormField
              label="Blog Category"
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
          </Card>

          {/* Status */}
          <Card className="p-8">
            <h2 className="mb-5 text-xl font-bold text-slate-900">
              Status
            </h2>

            <FormField
              label="Publication Status"
              error={form.formState.errors.status?.message}
            >
              <Select {...form.register("status")}>
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
                <option value="Archived">Archived</option>
              </Select>
            </FormField>
          </Card>
        </div>
        </div>
      </form>
    </>
  );
}
