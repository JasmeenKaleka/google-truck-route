"use client";

import { useEffect, useState } from "react";

import ArticleLayout from "@/components/blog/article-layout";
import PreviewEmpty from "@/components/blog/preview-empty";

import type { BlogPreview } from "@/types/blog";

export default function BlogPreviewPage() {
  const [blog, setBlog] = useState<BlogPreview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("blog-preview");

    if (stored) {
      try {
        setBlog(JSON.parse(stored));
      } catch (error) {
        console.error("Invalid preview data", error);
      }
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading preview...
      </main>
    );
  }

  if (!blog) {
    return <PreviewEmpty />;
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12">
      <ArticleLayout blog={blog} />
    </div>
  );
}