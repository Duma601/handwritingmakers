import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/routes";

export const shareImagePath = "/images/og.png";

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const { title, description, path, image } = input;
  const shareImage = image
    ? [{ url: image, width: 1200, height: 630, alt: title }]
    : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: "Handwriting Makers",
      type: "website",
      locale: "en_US",
      images: shareImage,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
