interface ArticleMetaProps {
  status: string;
  publishedAt?: string;
}

export default function ArticleMeta({
  status,
  publishedAt,
}: ArticleMetaProps) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">

      <span className="rounded-full bg-orange-100 px-3 py-1 font-medium text-orange-700">
        {status}
      </span>

      {publishedAt && (
        <span>
          {new Date(
            publishedAt
          ).toLocaleDateString()}
        </span>
      )}

    </div>
  );
}