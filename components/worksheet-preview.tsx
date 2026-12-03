"use client";

import { useState } from "react";
import { WorksheetSheet } from "@/components/worksheet-sheet";
import {
  DEFAULT_WORKSHEET_TEXT,
  buildWorksheetLayout,
  type HandwritingStyle,
  type PaperSize,
  type TracingMode,
} from "@/lib/worksheet";

type WorksheetPreviewProps = {
  /** Shown in the text field. An empty value falls back to sample text. */
  defaultText?: string;
};

function startingText(defaultText: string | undefined): string {
  const trimmed = defaultText?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : DEFAULT_WORKSHEET_TEXT;
}

/**
 * Live preview. Typing updates the sheet. There is no Generate button
 * and no Preview button. Download PDF prints the current page.
 */
export function WorksheetPreview({ defaultText }: WorksheetPreviewProps) {
  const initialText = startingText(defaultText);
  const [text, setText] = useState(initialText);
  const [style, setStyle] = useState<HandwritingStyle>("print");
  const [tracing, setTracing] = useState<TracingMode>("dashed");
  const [fontSize, setFontSize] = useState(52);
  const [lineHeight, setLineHeight] = useState(2.1);
  const [paper, setPaper] = useState<PaperSize>("letter");

  const layout = buildWorksheetLayout({
    text,
    style,
    tracing,
    fontSize,
    lineHeight,
    paper,
  });

  return (
    <div>
      <h2 className="sr-only">Worksheet preview</h2>
      <form className="no-print mb-6 grid max-w-xl gap-4 text-sm">
        <label className="grid gap-1">
          <span className="font-medium">Text</span>
          <textarea
            value={text}
            rows={3}
            onChange={(event) => {
              const next = event.target.value;
              setText(next.trim().length === 0 ? initialText : next);
            }}
            className="border border-neutral-400 px-2 py-1"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1">
            <span className="font-medium">Style</span>
            <select
              value={style}
              onChange={(event) =>
                setStyle(event.target.value as HandwritingStyle)
              }
              className="border border-neutral-400 bg-white px-2 py-1"
            >
              <option value="print">Print</option>
              <option value="cursive">Cursive</option>
            </select>
          </label>
          <label className="grid gap-1">
            <span className="font-medium">Tracing</span>
            <select
              value={tracing}
              onChange={(event) =>
                setTracing(event.target.value as TracingMode)
              }
              className="border border-neutral-400 bg-white px-2 py-1"
            >
              <option value="dashed">Dashed</option>
              <option value="outline">Outline</option>
              <option value="solid">Solid</option>
            </select>
          </label>
          <label className="grid gap-1">
            <span className="font-medium">Font size</span>
            <input
              type="number"
              min={28}
              max={72}
              value={fontSize}
              onChange={(event) => {
                const next = Number(event.target.value);
                if (Number.isFinite(next)) setFontSize(next);
              }}
              className="border border-neutral-400 px-2 py-1"
            />
          </label>
          <label className="grid gap-1">
            <span className="font-medium">Line height</span>
            <input
              type="number"
              min={1.6}
              max={2.8}
              step={0.1}
              value={lineHeight}
              onChange={(event) => {
                const next = Number(event.target.value);
                if (Number.isFinite(next)) setLineHeight(next);
              }}
              className="border border-neutral-400 px-2 py-1"
            />
          </label>
          <label className="grid gap-1">
            <span className="font-medium">Paper</span>
            <select
              value={paper}
              onChange={(event) => setPaper(event.target.value as PaperSize)}
              className="border border-neutral-400 bg-white px-2 py-1"
            >
              <option value="letter">US Letter</option>
              <option value="a4">A4</option>
            </select>
          </label>
        </div>
        {layout.omittedLineCount > 0 ? (
          <p className="text-neutral-700">
            This page fits {layout.lines.length} lines.{" "}
            {layout.omittedLineCount} more did not fit.
          </p>
        ) : null}
        <div>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-neutral-950 px-4 py-2 text-white"
          >
            Download PDF
          </button>
        </div>
      </form>
      <div className="worksheet-scroll overflow-x-auto">
        <WorksheetSheet layout={layout} />
      </div>
    </div>
  );
}
