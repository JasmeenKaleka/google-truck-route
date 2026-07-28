import { notFound } from "next/navigation";

import CategoryForm from "@/components/admin/categories/category-form";
import { getCategory } from "@/lib/categories/queries";

interface EditCategoryPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditCategoryPage({
  params,
}: EditCategoryPageProps) {
  const { id } = await params;

  let category;

  try {
    category = await getCategory(id);
  } catch {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">
          Edit Category
        </h1>

        <p className="mt-2 text-slate-500">
          Update this category.
        </p>
      </div>

      <CategoryForm
        mode="edit"
        categoryId={id}
        initialValues={{
          name: category.name,
          slug: category.slug,
          description: category.description ?? "",
          isActive: category.is_active,
          displayOrder: category.display_order,
        }}
      />
    </div>
  );
}