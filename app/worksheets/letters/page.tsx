import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/legal-shell";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";

const title = "Alphabet Tracing Worksheets — Handwriting Makers";
const description =
  "Free alphabet tracing worksheets for home and classroom. Print one letter at a time, uppercase then lowercase, on A4 or US Letter.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: paths.letters,
});

export default function LetterWorksheetsPage() {
  return (
    <LegalShell title="Alphabet Tracing Worksheets">
      <p>
        Alphabet tracing worksheets give a child one letter at a time, large
        enough to see where the stroke starts. Use them before a mixed spelling
        list. The goal of the page is the shape, not the word.
      </p>
      <h2 className="font-display text-2xl">One letter, then the next</h2>
      <p>
        Print a page for a single letter, uppercase first if that letter is
        new, then the matching lowercase. Letter tracing worksheets that crowd
        the whole alphabet onto one sheet hide the stroke you meant to teach.
        Stay with a letter until it sits on the line without turning around,
        then retire it and add the next one.
      </p>
      <h2 className="font-display text-2xl">Group letters that share a stroke</h2>
      <p>
        Teach the round group together: c, o, a, and d. They share a starting
        curve. Teach the tall group together: l, t, h, and b. A child who can
        make the shared stroke already has most of the next letter. Diagonal
        letters, such as v, w, x, and y, can wait until the curves and sticks
        are steady.
      </p>
      <h2 className="font-display text-2xl">How to use the page</h2>
      <p>
        Trace the dashed model slowly, then copy the same letter on the blank
        line. Say the letter name when the pencil starts, if that helps the
        child remember the start. Correct one thing: the start, the size, or
        the baseline. These letter tracing worksheets are for a short sitting,
        about ten minutes, with an adult beside a younger child.
      </p>
      <p>
        Print at 100 percent on the paper size you chose, US Letter or A4.
        Do not shrink the page to fit. A squeezed letter is harder to trace
        than the model you picked.
      </p>
      <p>
        When print letters are reliable, move on to{" "}
        <Link href={paths.cursive} className="underline">
          cursive handwriting worksheets
        </Link>
        . Until then, another alphabet page is the better next step. You can
        also type any letter into the{" "}
        <Link href={paths.generator} className="underline">
          worksheet generator
        </Link>{" "}
        and print that page the same way.
      </p>
    </LegalShell>
  );
}
