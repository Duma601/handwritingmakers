import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Cursive Handwriting Worksheets",
  description:
    "Cursive handwriting worksheets are coming soon, for joined-letter practice.",
  alternates: { canonical: absoluteUrl(paths.cursive) },
};

export default function CursiveWorksheetsPage() {
  return (
    <StubPage title="Cursive Handwriting Worksheets">
      <p>
        Cursive handwriting worksheets are coming soon. This page will collect
        printable practice for joined letters.
      </p>
    </StubPage>
  );
}
