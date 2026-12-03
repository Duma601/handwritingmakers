import type { Metadata } from "next";
import Link from "next/link";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  articleSections,
  categories,
  homeFaqs,
  type ArticlePart,
} from "@/lib/home-copy";
import { absoluteUrl, paths } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: absoluteUrl(paths.home) },
};

function ArticleText({ parts }: { parts: ArticlePart[] }) {
  return (
    <p>
      {parts.map((part, index) =>
        "href" in part ? (
          <Link key={index} href={part.href} className="underline">
            {part.text}
          </Link>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </p>
  );
}

export default function HomePage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-950">
          Handwriting Worksheets
        </h1>
        <p className="mt-4 text-lg leading-8 text-neutral-800">
          Printable tracing sheets for letters, numbers, sight words, and
          cursive. Each page is already sized for A4 or US Letter.
        </p>
        <p className="mt-6">
          <Link
            href={paths.generator}
            className="inline-block bg-neutral-950 px-4 py-3 text-white"
          >
            Free handwriting worksheet generator
          </Link>
        </p>
        <p className="mt-3">
          <Link href={paths.nameTracing} className="underline">
            Name tracing generator
          </Link>
        </p>
      </header>

      <section className="mt-10" aria-labelledby="worksheet-types">
        <h2
          id="worksheet-types"
          className="text-xl font-semibold text-neutral-950"
        >
          Worksheet types
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {categories.map((category) => (
            <li key={category.href}>
              <Link
                href={category.href}
                className="block h-full border border-neutral-300 p-4"
              >
                <span className="font-medium text-neutral-950">
                  {category.label}
                </span>
                <span className="mt-1 block text-sm leading-6 text-neutral-700">
                  {category.detail}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 max-w-2xl space-y-10 text-base leading-7 text-neutral-800">
        {articleSections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-xl font-semibold text-neutral-950">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, index) => (
              <ArticleText key={index} parts={paragraph} />
            ))}
          </section>
        ))}
      </div>

      <section className="mt-12 max-w-2xl" aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="text-xl font-semibold text-neutral-950"
        >
          Questions
        </h2>
        <dl className="mt-4 space-y-6">
          {homeFaqs.map((item) => (
            <div key={item.question}>
              <dt>
                <h3 className="font-medium text-neutral-950">{item.question}</h3>
              </dt>
              <dd className="mt-1 leading-7 text-neutral-800">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
