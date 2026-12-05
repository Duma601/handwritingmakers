import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Number tracing worksheets — Coming soon",
  description:
    "Number tracing worksheets are coming soon. Make a custom page in the handwriting worksheet generator.",
  alternates: { canonical: absoluteUrl(paths.numbers) },
  robots: { index: false, follow: true },
};

export default function NumberWorksheetsPage() {
  return (
    <ComingSoon
      kicker="coming soon"
      title="Number tracing worksheets"
      body="Prepared number sheets for this set are on the way. Meanwhile, make a custom printable page in the handwriting worksheet generator — type digits or a short line, then print at A4 or US Letter."
    />
  );
}
