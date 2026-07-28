import Link from "next/link";
import { Plus } from "lucide-react";

import BlogToolbar from "@/components/admin/blogs/blog-toolbar";
import BlogTable from "@/components/admin/blogs/blog-table";

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Blogs
            </h1>

            <p className="mt-1 text-slate-500">
              Create, edit and manage blog posts.
            </p>
          </div>

          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            <Plus size={18} />
            New Blog
          </Link>

        </div>

        <div className="mt-8">
          <BlogToolbar />
        </div>

        <div className="mt-6">
          <BlogTable />
        </div>

      </div>
    </main>
  );
}