import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Letter tracing worksheets — Coming soon",
  description:
    "Letter tracing worksheets are coming soon. Make a custom page in the handwriting worksheet generator.",
  alternates: { canonical: absoluteUrl(paths.letters) },
  robots: { index: false, follow: true },
};

export default function LetterWorksheetsPage() {
  return (
    <ComingSoon
      kicker="coming soon"
      title="Letter tracing worksheets"
      body="Prepared letter sheets for this set are on the way. Meanwhile, make a custom printable page in the handwriting worksheet generator — type any letters, words, or sentences, then print at A4 or US Letter."
    />
  );
}
