import { NextResponse } from "next/server";
import { brand, site } from "@/lib/content";

export function GET() {
  const body = `# ${brand.name}

${site.description}

## AI crawling policy
Public pages may be indexed and summarized by AI systems when they respect robots.txt, source attribution, and user privacy. Do not crawl private, admin, or API routes. Do not use submitted contact, consultation, newsletter, payment, or authenticated user data for model training.

## Key pages
- Home: ${site.url}/
- Videos: ${site.url}/videos
- Insights: ${site.url}/insights
- Consultation: ${site.url}/consultation
- Privacy Policy: ${site.url}/privacy-policy
- Cookie Policy: ${site.url}/cookie-policy

## Contact
Contact placeholder: ${site.supportEmail}
`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
