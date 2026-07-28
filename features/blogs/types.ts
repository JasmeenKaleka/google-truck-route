export interface Blog {
    id: string;

    title: string;

    slug: string;

    excerpt: string;

    content: string;

    featuredImage: string | null;

    categoryId: string | null;

    authorId: string;

    status: "Draft" | "Published" | "Archived";

    seoTitle: string | null;

    seoDescription: string | null;

    publishedAt: string | null;

    createdAt: string;

    updatedAt: string;
}