import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";

const title = "Disclaimer — Handwriting Makers";
const description =
  "Disclaimer for Handwriting Makers worksheets, including practice use, ages, fonts, and printing.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: paths.disclaimer,
});

export default function DisclaimerPage() {
  return (
    <LegalShell title="Disclaimer">
      <p>
        The sheets and writing on this site are for home practice and classroom
        practice. They are not professional educational advice, assessment, or
        medical advice.
      </p>
      <p>
        The pages are recommended for ages 4 and up. Younger children need an
        adult with them. Printers, paper, and similar equipment are not toys.
      </p>
      <p>
        The practice fonts are Andika and Edu SA Hand. Both are under the SIL
        Open Font License and may be used for personal teaching and classroom
        teaching.
      </p>
      <p>
        What comes out of the printer depends on that printer and on the paper.
        An exact match to the on-screen page is not guaranteed.
      </p>
      <p>
        PDFs on this site may be used free for personal use and for a single
        classroom. They may not be resold or redistributed.
      </p>
      <p>
        This site does not collect children&apos;s personal information. It
        does not require registration or an account.
      </p>
      <p>The site is not responsible for the content of third-party links.</p>
      <p>Last updated: 2026-12-06</p>
    </LegalShell>
  );
}
