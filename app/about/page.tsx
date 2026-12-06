import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { absoluteUrl, paths } from "@/lib/routes";

const title = "About — Handwriting Makers";
const description =
  "About Handwriting Makers, free printable handwriting and tracing sheets for home and classroom.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(paths.about) },
};

export default function AboutPage() {
  return (
    <LegalShell title="About">
      <p>
        Handwriting Makers makes free printable handwriting and tracing sheets
        for home and classroom.
      </p>
      <p>
        Use the generators to practice letters, numbers, sight words, cursive,
        or any custom text on A4 or US Letter paper.
      </p>
      <p>
        Category packs linked from the home page are coming soon. No account is
        required.
      </p>
    </LegalShell>
  );
}
