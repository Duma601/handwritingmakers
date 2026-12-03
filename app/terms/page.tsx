import type { Metadata } from "next";
import { StubPage } from "@/components/stub-page";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms for using free handwriting worksheets from Handwriting Makers.",
  alternates: { canonical: absoluteUrl(paths.terms) },
};

export default function TermsPage() {
  return (
    <StubPage title="Terms">
      <p>
        Personal study and non-profit classroom use are free. Reselling,
        bundling, or using the PDFs in a paid product is not allowed.
        Commercial bulk use needs permission from the site.
      </p>
    </StubPage>
  );
}
