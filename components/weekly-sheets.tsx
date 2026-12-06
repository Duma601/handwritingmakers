"use client";

import { useState } from "react";
import Link from "next/link";
import { ScaledSheet } from "@/components/scaled-sheet";
import { SheetModal } from "@/components/sheet-modal";
import { weeklySheets } from "@/lib/examples";
import { printSheet } from "@/lib/print-sheet";
import { paths } from "@/lib/routes";
import { buildWorksheetLayout } from "@/lib/worksheet";

const pdfName = {
  sentence: "sentence-sheet",
  numbers: "number-sheet",
  letters: "letter-sheet",
} as const;

export function WeeklySheets() {
  const [openId, setOpenId] = useState<string | null>(null);
  const sheets = weeklySheets.map((sheet) => ({
    ...sheet,
    layout: buildWorksheetLayout({
      text: sheet.text,
      style: "print",
      tracing: "dashed",
      fontSize: 48,
      lineHeight: 2,
      paper: "letter",
      guide: "baseline",
    }),
  }));
  const open = sheets.find((sheet) => sheet.id === openId) ?? null;

  return (
    <section className="bg-cream py-12">
      <div className="mx-auto max-w-[1180px] px-4 lg:px-10">
        <p className="font-caption text-2xl text-coral">fresh off the printer</p>
        <h2 className="font-display text-4xl text-ink sm:text-5xl">
          This week&apos;s free sheets
        </h2>
        <ul className="mt-6 grid gap-4 lg:grid-cols-3">
          {sheets.map((sheet) => (
            <li key={sheet.id} className="sticker bg-white p-4">
              <h3 className="font-display text-2xl">{sheet.title}</h3>
              <div className="mt-3 h-44 overflow-hidden rounded-xl border-[2.5px] border-ink bg-white">
                <ScaledSheet
                  layout={sheet.layout}
                  sheetId={`thumb-${sheet.id}`}
                />
              </div>
              <div className="no-print mt-4 flex flex-wrap items-center gap-2">
                <div className="segment" role="group" aria-label={`${sheet.title} paper size`}>
                  <a
                    href={`/pdf/${pdfName[sheet.id]}-letter.pdf`}
                    download
                    aria-current="true"
                  >
                    US Letter
                  </a>
                  <a href={`/pdf/${pdfName[sheet.id]}-a4.pdf`} download>
                    A4
                  </a>
                </div>
                <button
                  type="button"
                  className="btn btn-sun"
                  onClick={() => setOpenId(sheet.id)}
                >
                  Print this sheet
                </button>
                <Link href={paths.generator} className="btn btn-ghost">
                  Get more
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {open ? (
        <SheetModal
          title={open.title}
          layout={open.layout}
          sheetId="weekly"
          actionLabel="Print this sheet"
          onClose={() => setOpenId(null)}
          onAction={() => printSheet("weekly")}
        />
      ) : null}
    </section>
  );
}
