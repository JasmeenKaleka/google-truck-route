import ArticleBody from "./article-body";
import ArticleHeader from "./article-header";

import type { BlogPreview } from "@/types/blog";

interface Props {
  blog: BlogPreview;
}

export default function ArticleLayout({
  blog,
}: Props) {
  return (
    <main className="mx-auto max-w-4xl bg-white px-8 py-16">

      <ArticleHeader
        title={blog.title}
        excerpt={blog.excerpt}
        featuredImage={blog.featuredImage}
        status={blog.status}
        publishedAt={blog.publishedAt}
      />

      <ArticleBody
        content={blog.content}
      />

    </main>
  );
}