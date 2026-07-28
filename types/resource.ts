export interface ResourceCategory {
  id: string;
  name: string;
}

export interface Resource {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  file_url: string;
  file_size: number | null;
  file_type: string | null;
  thumbnail_url: string | null;
  download_count: number;
  category_id: string;
  featured: boolean;
  status: "Draft" | "Published" | "Archived";
  meta_title: string | null;
  meta_description: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category?: ResourceCategory | null;
  author?: {
    id: string;
    full_name: string;
  } | null;
}
