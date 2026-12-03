import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Letter Handwriting Worksheets",
  description:
    "Letter tracing worksheets are coming soon, for uppercase and lowercase print practice.",
  alternates: { canonical: absoluteUrl(paths.letters) },
};

export default function LetterWorksheetsPage() {
  return (
    <StubPage title="Letter Handwriting Worksheets">
      <p>
        Letter tracing worksheets are coming soon. This page will collect
        printable practice for uppercase and lowercase letters.
      </p>
    </StubPage>
  );
}
