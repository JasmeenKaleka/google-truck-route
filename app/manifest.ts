import type { MetadataRoute } from "next";
import { brand, site } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: "GTR",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#081120",
    theme_color: "#FF7A00",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png"
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png"
      }
    ]
  };
}
