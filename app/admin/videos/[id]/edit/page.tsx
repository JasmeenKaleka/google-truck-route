import { notFound } from "next/navigation";

import VideoForm from "@/components/admin/videos/video-form";
import {
  getVideo,
  getVideoCategories,
} from "@/lib/videos/queries";

interface EditVideoPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditVideoPage({
  params,
}: EditVideoPageProps) {
  const { id } = await params;

  let video;
  let categories;

  try {
    [video, categories] = await Promise.all([
      getVideo(id),
      getVideoCategories(),
    ]);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Edit Video
          </h1>
          <p className="mt-2 text-slate-500">
            Update this video.
          </p>
        </div>

        <VideoForm
          mode="edit"
          videoId={id}
          categories={categories}
          initialValues={{
            title: video.title,
            slug: video.slug,
            description: video.description ?? "",
            featuredImage: video.thumbnail_url ?? "",
            videoUrl: video.youtube_url,
            categoryId: video.category_id,
            featured: video.featured,
            status: video.status,
            metaTitle: video.meta_title ?? "",
            metaDescription: video.meta_description ?? "",
            publishedAt: video.published_at ?? "",
          }}
        />
      </div>
    </main>
  );
}
