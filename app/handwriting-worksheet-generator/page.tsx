import type { Metadata } from "next";
import { Suspense } from "react";
import { FaqList } from "@/components/faq-list";
import { WorksheetStudio } from "@/components/worksheet-studio";
import { faqJsonLd, webAppJsonLd } from "@/lib/json-ld";
import { shareImagePath } from "@/lib/metadata";
import { absoluteUrl, paths } from "@/lib/routes";
import { DEFAULT_WORKSHEET_TEXT } from "@/lib/worksheet";

const title = "Handwriting Worksheet Generator — Create Your Own Printable Sheets";
const description =
  "Create your own printable handwriting worksheets. Type any letters, words, or sentences, preview instantly, and print at A4 or US Letter size.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl(paths.generator) },
  openGraph: {
    title,
    description,
    url: absoluteUrl(paths.generator),
    siteName: "Handwriting Makers",
    type: "website",
    locale: "en_US",
    images: [{ url: shareImagePath, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImagePath],
  },
};

function startingText(raw: string | string[] | undefined) {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const prefill = value?.trim() ?? "";
  return prefill.length > 0 ? prefill.slice(0, 2000) : DEFAULT_WORKSHEET_TEXT;
}

async function StudioWithPrefill({
  searchParams,
}: {
  searchParams: Promise<{ text?: string | string[] }>;
}) {
  const params = await searchParams;
  return (
    <WorksheetStudio
      defaultText={startingText(params.text)}
      settingsKey="hm:handwriting-worksheet-generator:style"
      showExamples
      showSteps
    />
  );
}

export default function HandwritingWorksheetGeneratorPage({
  searchParams,
}: {
  searchParams: Promise<{ text?: string | string[] }>;
}) {
  const jsonLd = [
    faqJsonLd(),
    webAppJsonLd(paths.generator, "Handwriting Worksheet Generator", description),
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
        <h1 className="font-display text-3xl text-ink sm:text-5xl">
          Handwriting Worksheet Generator
        </h1>
        <p className="mt-2 text-lg">
          Type any text. The sheet updates as you type. No account needed.
        </p>
      </header>
      <Suspense
        fallback={
          <WorksheetStudio
            defaultText={DEFAULT_WORKSHEET_TEXT}
            settingsKey="hm:handwriting-worksheet-generator:style"
            showExamples
            showSteps
          />
        }
      >
        <StudioWithPrefill searchParams={searchParams} />
      </Suspense>
      <section className="no-print mx-auto mt-12 max-w-[1180px] px-4 pb-16 lg:px-10">
        <h2 className="text-center font-display text-4xl text-ink">Questions</h2>
        <div className="mt-6">
          <FaqList />
        </div>
      </section>
    </article>
  );
}
