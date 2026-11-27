import { BLOG_API_KEY, BLOG_API_URL } from "@/lib/blogApi";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap() {
  const baseUrl = SITE_URL;

  let blogs = [];

  if (!BLOG_API_KEY) {
    console.error("Failed to fetch blogs for sitemap: BLOG_API_KEY is not configured");
  } else {
    try {
      const res = await fetch(BLOG_API_URL, {
        headers: { "x-api-key": BLOG_API_KEY },
        next: { revalidate: 3600 },
      });

      if (!res.ok) {
        throw new Error(`Blog API returned HTTP ${res.status}`);
      }

      const data = await res.json();
      blogs = data?.blogs ?? [];
    } catch (error) {
      console.error("Failed to fetch blogs for sitemap:", error?.message);
    }
  }

  const blogUrls = blogs.map((blog) => ({
    url: `${baseUrl}/${blog.slug}`,
    lastModified: new Date(blog.updatedAt || blog.createdAt),
  }));

  const staticPages = [
    "",
    "/price",
    "/floor-plan",
    "/location",
    "/master-plan",
    "/amenities",
    "/about",
    "/bangalore",
    "/contact",
    "/privacy-policy",
    "/disclaimer",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...blogUrls];
}