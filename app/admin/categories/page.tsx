import Link from "next/link";
import { Plus } from "lucide-react";

import CategoryTable from "@/components/admin/categories/category-table";
import { getCategories } from "@/lib/categories/queries";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            Categories
          </h1>

          <p className="mt-2 text-slate-500">
            Organize blogs, videos and resources.
          </p>
        </div>

        <Link
          href="/admin/categories/new"
          className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-medium text-white transition hover:bg-orange-600"
        >
          <Plus size={18} />
          New Category
        </Link>
      </div>

      <CategoryTable categories={categories} />
    </div>
  );
}