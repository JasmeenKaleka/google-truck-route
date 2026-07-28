interface ArticleBodyProps {
  content: string;
}

export default function ArticleBody({
  content,
}: ArticleBodyProps) {
  return (
    <article
      className="ProseMirror mt-12"
      dangerouslySetInnerHTML={{
        __html: content,
      }}
    />
  );
}