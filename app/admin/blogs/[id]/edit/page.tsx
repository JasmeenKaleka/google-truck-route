import { notFound } from "next/navigation";

import BlogForm from "@/components/admin/blogs/blog-form";
import { getBlog } from "@/lib/blogs/queries";
import { getActiveCategories } from "@/lib/categories/queries";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditBlogPage({ params }: Props) {
  const { id } = await params;

  let blog;
  let categories;

  try {
    [blog, categories] = await Promise.all([
      getBlog(id),
      getActiveCategories(),
    ]);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Edit Blog
          </h1>

          <p className="mt-2 text-slate-500">
            Update this blog article.
          </p>
        </div>

        <BlogForm
          mode="edit"
          blogId={id}
          initialValues={{
            title: blog.title,
            slug: blog.slug,
            excerpt: blog.excerpt ?? "",
            content: blog.content,
            featuredImage: blog.featured_image ?? "",
            categoryId: blog.category_id ?? "",
            status: blog.status,
            seoTitle: blog.meta_title ?? "",
            seoDescription: blog.meta_description ?? "",
            publishedAt: blog.published_at ?? "",
          }}
          categories={categories}
        />
      </div>
    </main>
  );
}
