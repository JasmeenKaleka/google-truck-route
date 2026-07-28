import BlogForm from "@/components/admin/blogs/blog-form";
import { getActiveCategories } from "@/lib/categories/queries";

export default async function NewBlogPage() {
  const categories = await getActiveCategories();

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Create Blog
          </h1>

          <p className="mt-2 text-slate-500">
            Create and publish a new blog article.
          </p>
        </div>

        <BlogForm categories={categories} />
      </div>
    </main>
  );
}