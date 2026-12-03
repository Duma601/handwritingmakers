import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Handwriting Worksheets by Grade",
  description:
    "Handwriting worksheets by grade are coming soon, from the early years through later grades.",
  alternates: { canonical: absoluteUrl(paths.byGrade) },
};

export default function WorksheetsByGradePage() {
  return (
    <StubPage title="Handwriting Worksheets by Grade">
      <p>
        Handwriting worksheets by grade are coming soon. This page will sort
        practice sheets from the early years through later grades.
      </p>
    </StubPage>
  );
}
