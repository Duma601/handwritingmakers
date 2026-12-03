import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Number Handwriting Worksheets",
  description:
    "Number tracing worksheets are coming soon, for digits from 0 through 9.",
  alternates: { canonical: absoluteUrl(paths.numbers) },
};

export default function NumberWorksheetsPage() {
  return (
    <StubPage title="Number Handwriting Worksheets">
      <p>
        Number tracing worksheets are coming soon. This page will collect
        printable practice for the digits 0 through 9.
      </p>
    </StubPage>
  );
}
