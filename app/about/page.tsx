import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Handwriting Makers, a site for free printable handwriting worksheets.",
  alternates: { canonical: absoluteUrl(paths.about) },
};

export default function AboutPage() {
  return (
    <StubPage title="About">
      <p>
        Handwriting Makers publishes free printable handwriting worksheets
        for personal study and non-profit classroom use. The full worksheet
        guides and generators are still being written.
      </p>
    </StubPage>
  );
}
