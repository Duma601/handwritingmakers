import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Handwriting Worksheet Generator",
  description:
    "The free handwriting worksheet generator is coming soon. Custom tracing text on A4 or US Letter.",
  alternates: { canonical: absoluteUrl(paths.generator) },
};

export default function HandwritingWorksheetGeneratorPage() {
  return (
    <StubPage title="Handwriting Worksheet Generator">
      <p>
        The handwriting worksheet generator is coming soon. You will be able
        to type a line, choose print or cursive tracing, and print it on A4
        or US Letter paper.
      </p>
    </StubPage>
  );
}
