import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { WorksheetStudio } from "@/components/worksheet-studio";
import { faqJsonLd, webAppJsonLd } from "@/lib/json-ld";
import { absoluteUrl, paths } from "@/lib/routes";

const title = "Name Tracing Generator — Create Custom Name Practice Sheets";
const description =
  "Create custom name tracing worksheets. Type a name, preview in print or cursive, and print practice sheets at A4 or US Letter size.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(paths.nameTracing) },
};

export default function NameTracingGeneratorPage() {
  const jsonLd = [
    faqJsonLd(),
    webAppJsonLd(paths.nameTracing, "Name Tracing Generator", description),
  ];

  return (
    <article className="py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="mx-auto max-w-[1360px] px-4 pb-6 lg:px-10">
        <h1 className="font-display text-3xl text-ink sm:text-5xl">Name Tracing Generator</h1>
        <p className="mt-2 text-lg">
          Type a first name, last name, or both. The sheet updates as you type.
        </p>
      </header>
      <WorksheetStudio
        defaultText="Emma"
        settingsKey="hm:name-tracing-generator:style"
        showExamples
      />
      <section className="no-print mx-auto mt-12 max-w-[1180px] px-4 pb-16 lg:px-10">
        <h2 className="text-center font-display text-4xl text-ink">Questions</h2>
        <div className="mt-6">
          <FaqList />
        </div>
      </section>
    </article>
  );
}
