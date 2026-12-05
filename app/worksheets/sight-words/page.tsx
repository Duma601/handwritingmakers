import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Sight word worksheets — Coming soon",
  description:
    "Sight word worksheets are coming soon. Make a custom page in the handwriting worksheet generator.",
  alternates: { canonical: absoluteUrl(paths.sightWords) },
  robots: { index: false, follow: true },
};

export default function SightWordWorksheetsPage() {
  return (
    <ComingSoon
      kicker="coming soon"
      title="Sight word worksheets"
      body="Prepared sight word sheets for this set are on the way. Meanwhile, make a custom printable page in the handwriting worksheet generator — type words the reader already knows, then print at A4 or US Letter."
    />
  );
}
