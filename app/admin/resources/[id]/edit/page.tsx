import { notFound } from "next/navigation";

import ResourceForm from "@/components/admin/resources/resource-form";
import {
  getResource,
  getResourceCategories,
} from "@/lib/resources/queries";

interface EditResourcePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditResourcePage({
  params,
}: EditResourcePageProps) {
  const { id } = await params;

  let resource;
  let categories;

  try {
    [resource, categories] = await Promise.all([
      getResource(id),
      getResourceCategories(),
    ]);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Edit Resource
          </h1>

          <p className="mt-2 text-slate-500">
            Update this resource.
          </p>
        </div>

        <ResourceForm
          mode="edit"
          resourceId={id}
          categories={categories}
          initialValues={{
            title: resource.title,
            slug: resource.slug,
            description: resource.description ?? "",
            thumbnail: resource.thumbnail_url ?? "",
            fileUrl: resource.file_url ?? "",
            externalLink: resource.external_link ?? "",
            categoryId: resource.category_id,
            featured: resource.featured,
            status: resource.status,
            metaTitle: resource.meta_title ?? "",
            metaDescription: resource.meta_description ?? "",
          }}
        />
      </div>
    </main>
  );
}