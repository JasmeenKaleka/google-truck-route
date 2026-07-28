import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

import type { Category } from "@/types/category";
import DeleteCategoryDialog from "./delete-category-dialog";
interface CategoryTableProps {
  categories: Category[];
}

export default function CategoryTable({
  categories,
}: CategoryTableProps) {
  if (categories.length === 0) {
    return (
      <div className="rounded-2xl border bg-white p-12 text-center shadow-sm">
        <h2 className="text-xl font-semibold">
          No Categories
        </h2>

        <p className="mt-2 text-slate-500">
          Create your first category.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <table className="w-full">
        <thead className="bg-slate-50">
          <tr className="text-left">
            <th className="px-6 py-4">Name</th>
            <th className="px-6 py-4">Slug</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Order</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr
              key={category.id}
              className="border-t"
            >
              <td className="px-6 py-4 font-medium">
                {category.name}
              </td>

              <td className="px-6 py-4 text-slate-500">
                {category.slug}
              </td>

              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    category.is_active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {category.is_active ? "Active" : "Inactive"}
                </span>
              </td>

              <td className="px-6 py-4">
                {category.display_order}
              </td>

              <td className="px-6 py-4">
                <div className="flex gap-3">
                  <Link
                    href={`/admin/categories/${category.id}/edit`}
                  >
                    <Pencil
                      size={18}
                      className="text-slate-600 hover:text-orange-600"
                    />
                  </Link>

                  <DeleteCategoryDialog
  id={category.id}
  name={category.name}
/>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}