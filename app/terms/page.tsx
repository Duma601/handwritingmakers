import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";
import { absoluteUrl, paths } from "@/lib/routes";

const title = "Terms of Use — Handwriting Makers";
const description =
  "Terms of use for free handwriting worksheets from Handwriting Makers.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(paths.terms) },
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Use">
      <p>
        Handwriting Makers provides free printable practice sheets for personal
        study and for non-profit classrooms.
      </p>
      <h2 className="font-display text-2xl">Allowed use</h2>
      <p>
        Personal study and non-profit classroom use are free. Reselling,
        bundling, or using the PDFs in a paid product is not allowed.
        Commercial bulk use needs permission from the site.
      </p>
      <h2 className="font-display text-2xl">Worksheets</h2>
      <p>
        Sheets are practice pages. They do not replace a school handwriting
        program. Print them at 100 percent on A4 or US Letter.
      </p>
      <h2 className="font-display text-2xl">No account</h2>
      <p>
        You do not need an account to use the generators or to print a sheet.
      </p>
    </LegalShell>
  );
}