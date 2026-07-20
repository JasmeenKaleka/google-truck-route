import { NextResponse } from "next/server";
import { insights, site } from "@/lib/content";

export function GET() {
  const items = insights
    .map((post) => {
      return `
        <item>
          <title>${post.title}</title>
          <link>${site.url}/insights</link>
          <description>${post.excerpt}</description>
          <guid>${site.url}/insights#${encodeURIComponent(post.title)}</guid>
        </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0">
      <channel>
        <title>Google Truck Route</title>
        <link>${site.url}</link>
        <description>${site.description}</description>
        ${items}
      </channel>
    </rss>`;

  return new NextResponse(xml.trim(), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
