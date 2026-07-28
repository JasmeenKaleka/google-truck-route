import ArticleMeta from "./article-meta";

interface ArticleHeaderProps {
  title: string;
  excerpt: string;
  featuredImage: string;
  status: string;
  publishedAt?: string;
}

export default function ArticleHeader({
  title,
  excerpt,
  featuredImage,
  status,
  publishedAt,
}: ArticleHeaderProps) {
  return (
    <header>

      {featuredImage && (
        <img
          src={featuredImage}
          alt={title}
          className="mb-8 h-[420px] w-full rounded-2xl object-cover"
        />
      )}

      <h1 className="text-5xl font-bold leading-tight text-slate-900">
        {title}
      </h1>

      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
        {excerpt}
      </p>

      <ArticleMeta
        status={status}
        publishedAt={publishedAt}
      />

    </header>
  );
}