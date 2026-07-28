import CategoryForm from "@/components/admin/categories/category-form";

export default function NewCategoryPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">
          Create Category
        </h1>

        <p className="mt-2 text-slate-500">
          Create a new category for blogs, videos, and resources.
        </p>
      </div>

      <CategoryForm mode="create" />
    </div>
  );
}