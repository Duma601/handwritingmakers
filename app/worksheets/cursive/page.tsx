import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/legal-shell";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/routes";

const title = "Cursive Handwriting Worksheets — Handwriting Makers";
const description =
  "Free cursive handwriting worksheets for joins, loops, and short words. Print on A4 or US Letter after print letters are steady.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: paths.cursive,
});

export default function CursiveWorksheetsPage() {
  return (
    <LegalShell title="Cursive Handwriting Worksheets">
      <p>
        Cursive handwriting worksheets are for the step after print. Separate
        letters should already sit on the line. Joins come next. Loops and
        capitals come after the joins are calm.
      </p>
      <h2 className="font-display text-2xl">Start with joins, not flourishes</h2>
      <p>
        Begin with letters that barely change when they connect: c, a, d, g,
        and o. One word is a full first page. A sentence too soon turns into a
        tangle, and the child rushes the last letters. Cursive handwriting
        worksheets that stay on one word let you see the join instead of the
        rush.
      </p>
      <h2 className="font-display text-2xl">Follow the school script</h2>
      <p>
        Most schools add cursive around second or third grade. Some teach it
        from the start. Use the letters the child has to write in class. A
        different cursive at home fights the one the teacher is marking. If
        print is still reversing, go back to{" "}
        <Link href={paths.letters} className="underline">
          alphabet tracing worksheets
        </Link>{" "}
        for that letter before you add a join.
      </p>
      <h2 className="font-display text-2xl">One page, one rule</h2>
      <p>
        Keep print and cursive on different pages. Trace the dashed word, then
        write it on the blank line. Correct one thing: the join, the size, or
        the baseline. Stop while the line still looks careful. Ten minutes is
        enough.
      </p>
      <p>
        Print at 100 percent on US Letter or A4. Do not use Fit to Page. The
        model is already the size of the paper you chose. To practice a name
        or a spelling word in cursive, type it in the{" "}
        <Link href={paths.generator} className="underline">
          worksheet generator
        </Link>{" "}
        and choose cursive before you print.
      </p>
    </LegalShell>
  );
}
