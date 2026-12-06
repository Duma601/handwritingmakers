"use client";

import { useState } from "react";
import { ScaledSheet } from "@/components/scaled-sheet";
import { printSheet } from "@/lib/print-sheet";
import {
  DEFAULT_WORKSHEET_TEXT,
  buildWorksheetLayout,
  type HandwritingStyle,
  type PaperSize,
} from "@/lib/worksheet";

const SHEET_ID = "home-practice";

function paperLabel(paper: PaperSize) {
  return paper === "a4" ? "A4" : "US Letter";
}

export function HomePractice() {
  const [text, setText] = useState(DEFAULT_WORKSHEET_TEXT);
  const [style, setStyle] = useState<HandwritingStyle>("print");
  const [paper, setPaper] = useState<PaperSize>("letter");
  const layout = buildWorksheetLayout({
    text,
    style,
    tracing: "dashed",
    fontSize: 48,
    lineHeight: 2,
    paper,
    guide: "baseline",
  });

  return (
    <div className="mt-5">
      <div className="flex flex-col gap-3 text-ink sm:flex-row">
        <div role="radiogroup" aria-label="Style" className="segment sm:max-w-xs sm:flex-1">
          {(["print", "cursive"] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={style === value}
              onClick={() => setStyle(value)}
            >
              {value === "print" ? "Print" : "Cursive"}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label="Paper" className="segment sm:max-w-xs sm:flex-1">
          {(["letter", "a4"] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={paper === value}
              onClick={() => setPaper(value)}
            >
              {paperLabel(value)}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-3 md:flex-row">
        <label className="sr-only" htmlFor="practice-text">
          Practice text
        </label>
        <input
          id="practice-text"
          name="text"
          value={text}
          placeholder="e.g. Mia, dinosaur, the, and, you..."
          onChange={(event) => setText(event.target.value)}
          className="min-h-12 w-full rounded-full border-[2.5px] border-ink bg-white px-4 text-ink md:min-w-0 md:flex-1"
        />
        <button
          type="button"
          className="btn btn-sun w-full md:w-auto"
          onClick={() => printSheet(SHEET_ID)}
        >
          Print this sheet
        </button>
      </div>
      <noscript className="mt-3 block">
        {"Don't want to type? Download a ready-made sheet below."}
      </noscript>
      <div className="mt-4 h-44 overflow-hidden rounded-xl border-[2.5px] border-ink bg-white">
        <ScaledSheet layout={layout} sheetId={SHEET_ID} />
      </div>
    </div>
  );
}
