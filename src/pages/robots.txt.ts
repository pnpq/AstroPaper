import type { APIRoute } from "astro";

const getRobotsTxt = (sitemapURL: URL) => `
User-agent: *
Allow: /

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Astro site URL is not configured");
  }

  const baseURL = new URL(
    `${import.meta.env.BASE_URL.replace(/\/+$/, "")}/`,
    site
  );
  const sitemapURL = new URL("sitemap-index.xml", baseURL);

  return new Response(getRobotsTxt(sitemapURL), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
