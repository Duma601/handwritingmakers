import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Handwriting worksheets by grade — Coming soon",
  description:
    "Handwriting worksheets by grade are coming soon. Make a custom page in the handwriting worksheet generator.",
  alternates: { canonical: absoluteUrl(paths.byGrade) },
  robots: { index: false, follow: true },
};

export default function WorksheetsByGradePage() {
  return (
    <ComingSoon
      kicker="coming soon"
      title="Handwriting worksheets by grade"
      body="Grade sets are on the way. Meanwhile, make a custom printable page in the handwriting worksheet generator — type a short line, then print at A4 or US Letter."
    />
  );
}