import { createClient } from "@prismicio/client";

const STATIC_ROUTES = [
  "/",
  "/services",
  "/services/transportation",
  "/services/freight-forwarding",
  "/prices",
  "/contacts",
  "/blog",
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const siteUrl = ((config.public.siteUrl as string) || "https://mitech.ooo").replace(
    /\/+$/,
    "",
  );

  const urls: Array<{ loc: string; lastmod?: string }> = STATIC_ROUTES.map(
    (path) => ({
      loc: `${siteUrl}${path}`,
    }),
  );

  try {
    const client = createClient("mitech1");
    const posts = await client.getAllByType("post");
    for (const post of posts) {
      if (!post.uid) continue;
      urls.push({
        loc: `${siteUrl}/blog/${post.uid}`,
        lastmod: post.last_publication_date
          ? new Date(post.last_publication_date).toISOString().split("T")[0]
          : undefined,
      });
    }
  } catch (error) {
    console.error("Failed to fetch Prismic posts for sitemap:", error);
  }

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => {
      const lastmodTag = u.lastmod ? `<lastmod>${escapeXml(u.lastmod)}</lastmod>` : "";
      return `  <url><loc>${escapeXml(u.loc)}</loc>${lastmodTag}</url>`;
    }),
    "</urlset>",
  ].join("\n");

  setHeader(event, "Content-Type", "application/xml; charset=utf-8");
  return body;
});
