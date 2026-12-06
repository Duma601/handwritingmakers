import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqList, faqJsonLd } from "@/components/faq-list";
import { HomeGuide } from "@/components/home-guide";
import { HomePractice } from "@/components/home-practice";
import { WeeklySheets } from "@/components/weekly-sheets";
import { HOME_DESCRIPTION, HOME_TITLE, packs } from "@/lib/home-copy";
import { pageMetadata, shareImagePath } from "@/lib/metadata";
import { paths } from "@/lib/routes";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: paths.home,
  image: shareImagePath,
});

const steps = [
  {
    n: "1",
    tone: "bg-coral text-white",
    title: "Type your text",
    body: "Letters, words, or a short sentence.",
  },
  {
    n: "2",
    tone: "bg-sky text-ink",
    title: "Set the style",
    body: "Print or cursive; dashed, outline, or solid, paper size and guide lines.",
  },
  {
    n: "3",
    tone: "bg-mint text-ink",
    title: "Preview and print",
    body: "Check the live preview, then print at 100% on A4 or US Letter.",
  },
];

export default function HomePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <section className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,1fr)_108px] items-center gap-3 px-4 py-8 sm:grid-cols-[minmax(0,1fr)_200px] sm:gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-8 lg:px-10 lg:py-14">
        <div>
          <p className="font-caption inline-flex rounded-full border-[2.5px] border-ink px-3 py-1 text-xl text-coral">
            * Free forever · No sign-up needed
          </p>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Handwriting Worksheets
          </h1>
          <p className="font-display mt-2 text-[clamp(2rem,4.2vw,3.75rem)] leading-none font-bold text-ink">
            <span className="block">Trace it. Then</span>
            <span className="relative mt-1 inline-block px-[0.15em] whitespace-nowrap">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-[0.22em] h-[0.56em] rounded-full bg-sun"
              />
              <span className="relative">try it yourself.</span>
            </span>
          </p>
          <p className="mt-4 max-w-xl text-lg leading-8">
            Printable handwriting sheets for ages 4–12 — letters, numbers, sight
            words and cursive. Pick a pack, print one page, and give a kid ten
            happy minutes.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={paths.generator} className="btn btn-coral">
              Make a handwriting worksheet
            </Link>
            <Link href={paths.nameTracing} className="btn btn-ghost">
              Make a name sheet
            </Link>
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-extrabold">
            <li className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-mint" aria-hidden="true" />
              Free forever · no account
            </li>
            <li className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-mint" aria-hidden="true" />
              Prints at 100% on A4 &amp; US Letter
            </li>
          </ul>
        </div>
        <Image
          src="/images/hero-mascot.webp"
          alt="Pencil mascot waving beside letter and name tracing cards"
          width={720}
          height={720}
          priority
          className="mx-auto w-full max-w-md"
        />
      </section>

      <section className="bg-cream py-8">
        <div className="mx-auto max-w-[1180px] px-4 lg:px-10">
          <p className="font-caption text-2xl text-coral">start here</p>
          <h2 className="font-display text-4xl text-ink sm:text-5xl">
            Free handwriting worksheets, sorted by skill
          </h2>
          <p className="mt-2 max-w-2xl text-lg text-ink">
            Four choices, sorted the way kids actually learn. Every page is one
            skill, one sheet.
          </p>
          <ul className="mt-6 grid gap-4 lg:grid-cols-4">
          {packs.map((pack) => {
            const className = "sticker relative block h-full bg-white p-4";
            const linked = pack.href === paths.letters || pack.href === paths.cursive;
            const body = (
              <>
                {linked ? null : (
                  <span className="font-caption absolute top-3 right-3 -rotate-6 text-xl text-coral">
                    coming soon
                  </span>
                )}
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border-[2.5px] border-ink font-display text-lg ${pack.tone}`}
                >
                  {pack.kicker}
                </span>
                <span className="mt-4 block font-display text-2xl">{pack.title}</span>
                <span className="mt-1 block pr-6 text-sm leading-6">{pack.detail}</span>
              </>
            );
            return (
              <li key={pack.href}>
                {linked ? (
                  <Link href={pack.href} className={className}>
                    {body}
                  </Link>
                ) : (
                  <span className={className}>{body}</span>
                )}
              </li>
            );
          })}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-4 py-14 text-center lg:px-10">
        <p className="font-caption text-2xl text-coral">easy as 1 · 2 · 3</p>
        <h2 className="font-display text-4xl text-ink sm:text-5xl">How it works</h2>
        <p className="mt-2 text-lg">Three taps and a printer. That is the whole ritual.</p>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n}>
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-ink font-display text-xl shadow-[3px_3px_0_#1F2C38] ${step.tone}`}
              >
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
              <p className="mt-1 leading-7">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mx-auto max-w-[1180px] px-4 lg:px-10">
        <section className="grid items-start gap-6 rounded-3xl border-[2.5px] border-ink bg-coral p-6 text-white shadow-[4px_4px_0_#1F2C38] md:grid-cols-[minmax(0,1fr)_280px] md:p-8">
          <div>
            <h2 className="font-display text-4xl leading-none text-white sm:text-5xl">
              Make your own handwriting worksheets
            </h2>
            <p className="mt-3 max-w-xl text-lg leading-8 text-white">
              Type a name, a spelling word, or a line from a bedtime book. We
              will build a printable sheet in about four seconds.
            </p>
            <HomePractice />
            <p className="mt-3 text-sm font-extrabold text-white">
              No account. Just a page and a pencil.
            </p>
          </div>
          <Image
            src="/images/banner-mascot.webp"
            alt="Pencil mascot drawing a rainbow on a practice sheet"
            width={393}
            height={336}
            className="mx-auto hidden h-auto w-full max-w-[240px] md:block"
          />
        </section>
      </div>

      <div className="mt-10">
        <WeeklySheets />
      </div>

      <div className="mx-auto max-w-[760px] px-4 py-14 lg:px-6">
        <HomeGuide />
      </div>

      <div className="mx-auto max-w-[1180px] px-4 pb-16 lg:px-10">
        <section className="mt-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-center font-display text-4xl text-ink sm:text-5xl">
            Handwriting worksheets: common questions
          </h2>
          <div className="mt-6">
            <FaqList />
          </div>
        </section>
      </div>
    </div>
  );
}
