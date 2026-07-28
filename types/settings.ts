export interface SiteSettings {
  id: string;

  site_name: string;

  logo_url: string;

  favicon_url: string;

  default_meta_title: string;

  default_meta_description: string;

  contact_email: string;

  contact_phone: string;

  social_links: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
    twitter?: string;
  };

  created_at: string;

  updated_at: string;
}