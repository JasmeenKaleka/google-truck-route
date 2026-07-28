import ResourceForm from "@/components/admin/resources/resource-form";
import { getResourceCategories } from "@/lib/resources/queries";

export default async function NewResourcePage() {
  const categories = await getResourceCategories();

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Create Resource
          </h1>

          <p className="mt-2 text-slate-500">
            Add a new resource to your website.
          </p>
        </div>

        <ResourceForm
          mode="create"
          categories={categories}
        />
      </div>
    </main>
  );
}