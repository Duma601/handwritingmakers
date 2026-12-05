import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Cursive handwriting worksheets — Coming soon",
  description:
    "Cursive handwriting worksheets are coming soon. Make a custom page in the handwriting worksheet generator.",
  alternates: { canonical: absoluteUrl(paths.cursive) },
  robots: { index: false, follow: true },
};

export default function CursiveWorksheetsPage() {
  return (
    <ComingSoon
      kicker="coming soon"
      title="Cursive handwriting worksheets"
      body="Prepared cursive sheets for this set are on the way. Meanwhile, make a custom printable page in the handwriting worksheet generator — choose cursive, then print at A4 or US Letter."
    />
  );
}
