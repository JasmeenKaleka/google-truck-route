export interface VideoCategory {
  id: string;
  name: string;
}

export interface Video {
  id: string;
  title: string;
  slug: string;
  youtube_url: string;
  youtube_video_id: string;
  thumbnail_url: string | null;
  description: string | null;
  category_id: string;
  featured: boolean;
  status: "Draft" | "Published" | "Archived";
  meta_title: string | null;
  meta_description: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category?: VideoCategory | null;
  author?: {
    id: string;
    full_name: string;
  } | null;
}
