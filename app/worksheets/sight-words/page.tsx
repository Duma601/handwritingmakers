import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Sight Word Worksheets",
  description:
    "Sight word handwriting worksheets are coming soon, for words a child can already read.",
  alternates: { canonical: absoluteUrl(paths.sightWords) },
};

export default function SightWordWorksheetsPage() {
  return (
    <StubPage title="Sight Word Worksheets">
      <p>
        Sight word worksheets are coming soon. This page will collect tracing
        lines for words the reader already knows.
      </p>
    </StubPage>
  );
}
