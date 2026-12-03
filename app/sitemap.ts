import type { MetadataRoute } from "next";
import { absoluteUrl, publicPaths } from "@/lib/routes";

const priorityByPath: Record<(typeof publicPaths)[number], number> = {
  "/": 1,
  "/handwriting-worksheet-generator/": 0.9,
  "/name-tracing-generator/": 0.8,
  "/worksheets/letters/": 0.7,
  "/worksheets/numbers/": 0.7,
  "/worksheets/sight-words/": 0.7,
  "/worksheets/cursive/": 0.7,
  "/worksheets/by-grade/": 0.7,
  "/about/": 0.3,
  "/privacy/": 0.2,
  "/terms/": 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: "2026-12-03",
    changeFrequency: path === "/" || path.includes("generator") ? "weekly" : "monthly",
    priority: priorityByPath[path],
  }));
}
