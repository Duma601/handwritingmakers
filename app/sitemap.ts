import type { MetadataRoute } from "next";
import { absoluteUrl, officialPaths } from "@/lib/routes";

const priorityByPath: Record<(typeof officialPaths)[number], number> = {
  "/": 1,
  "/handwriting-worksheet-generator/": 0.9,
  "/name-tracing-generator/": 0.8,
  "/worksheets/letters/": 0.8,
  "/worksheets/cursive/": 0.7,
  "/about/": 0.3,
  "/contact/": 0.3,
  "/privacy/": 0.2,
  "/terms/": 0.2,
  "/disclaimer/": 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return officialPaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: "2026-12-06",
    changeFrequency:
      path === "/" || path.includes("generator")
        ? "weekly"
        : path.includes("/worksheets/")
          ? "monthly"
          : "yearly",
    priority: priorityByPath[path],
  }));
}
