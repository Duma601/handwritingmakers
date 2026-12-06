import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { LegalShell } from "@/components/legal-shell";
import { lettersFaqs, lettersIntro, lettersSections } from "@/lib/letters-copy";
import { faqJsonLd } from "@/lib/json-ld";
import { pageMetadata, shareImagePath } from "@/lib/metadata";
import { paths } from "@/lib/routes";

const title = "Alphabet Tracing Worksheets — Handwriting Makers";
const description =
  "Free alphabet tracing worksheets for home and classroom. Print one letter at a time, uppercase then lowercase, on A4 or US Letter.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: paths.letters,
  image: shareImagePath,
});

export default function LetterWorksheetsPage() {
  return (
    <LegalShell title="Alphabet Tracing Worksheets">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(lettersFaqs)).replace(/</g, "\\u003c"),
        }}
      />
      {lettersIntro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {lettersSections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <h2 className="font-display text-2xl">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <p>
        When those print letters stay on the line, move on to{" "}
        <Link href={paths.cursive} className="underline">
          cursive handwriting worksheets
        </Link>
        . To practice one letter or a name, type it in the{" "}
        <Link href={paths.generator} className="underline">
          worksheet generator
        </Link>{" "}
        and print that page the same way.
      </p>
      <h2 className="font-display text-2xl">Common questions</h2>
      <FaqList items={lettersFaqs} />
    </LegalShell>
  );
}
