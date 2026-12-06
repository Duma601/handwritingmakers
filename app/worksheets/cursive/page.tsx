import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { LegalShell } from "@/components/legal-shell";
import { cursiveFaqs, cursiveIntro, cursiveSections } from "@/lib/cursive-copy";
import { faqJsonLd } from "@/lib/json-ld";
import { pageMetadata, shareImagePath } from "@/lib/metadata";
import { paths } from "@/lib/routes";

const title = "Cursive Handwriting Worksheets — Handwriting Makers";
const description =
  "Free cursive handwriting worksheets for joins, loops, and short words. Print on A4 or US Letter after print letters are steady.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: paths.cursive,
  image: shareImagePath,
});

export default function CursiveWorksheetsPage() {
  return (
    <LegalShell title="Cursive Handwriting Worksheets">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(cursiveFaqs)).replace(/</g, "\\u003c"),
        }}
      />
      {cursiveIntro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {cursiveSections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <h2 className="font-display text-2xl">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <p>
        If print letters are still reversing, go back to{" "}
        <Link href={paths.letters} className="underline">
          alphabet tracing worksheets
        </Link>{" "}
        for that letter before you add a join. To practice one name or spelling
        word, type it in the{" "}
        <Link href={paths.generator} className="underline">
          worksheet generator
        </Link>{" "}
        and choose cursive before you print.
      </p>
      <h2 className="font-display text-2xl">Common questions</h2>
      <FaqList items={cursiveFaqs} />
    </LegalShell>
  );
}
