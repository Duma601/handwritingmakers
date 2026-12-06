import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";

const title = "About — Handwriting Makers";
const description =
  "About Handwriting Makers, free printable handwriting and tracing sheets for home and classroom.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: paths.about,
});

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
        Letter and cursive packs are ready to print. Number and sight-word packs
        are still on the way. No account is required.
      </p>
    </LegalShell>
  );
}
