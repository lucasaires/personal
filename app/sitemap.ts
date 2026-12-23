import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!siteUrl) return [];

  const paths = [
    "/",
    "/about",
    "/projects",
    "/contact",
    "/en",
    "/en/about",
    "/en/projects",
    "/en/contact",
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" || path === "/en" ? 1 : 0.7,
  }));
}