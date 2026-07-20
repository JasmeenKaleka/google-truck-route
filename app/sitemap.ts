import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

const routes = [
  "",
  "/about",
  "/videos",
  "/insights",
  "/dispatch-course",
  "/consultation",
  "/contact",
  "/support",
  "/privacy-policy",
  "/terms",
  "/terms-of-service",
  "/cookie-policy",
  "/disclaimer",
  "/accessibility",
  "/dmca"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7
  }));
}
