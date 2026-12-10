import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";

const BASE = "https://www.techiedoods.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/company",
    "/partners",
    "/blog",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const pages = routes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const posts = POSTS.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T12:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
