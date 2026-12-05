"use client";

import { useState, useSyncExternalStore } from "react";
import { ScaledSheet } from "@/components/scaled-sheet";
import { HelpTip } from "@/components/help-tip";
import { SheetModal } from "@/components/sheet-modal";
import { sheetExamples, type SheetExample } from "@/lib/examples";
import { printSheet } from "@/lib/print-sheet";
import {
  DEFAULT_WORKSHEET_TEXT,
  buildWorksheetLayout,
  type GuideMode,
  type HandwritingStyle,
  type PaperSize,
  type TracingMode,
} from "@/lib/worksheet";

function startingText(defaultText: string | undefined): string {
  const trimmed = defaultText?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : DEFAULT_WORKSHEET_TEXT;
}

function paperLabel(paper: PaperSize) {
  return paper === "a4" ? "A4" : "US Letter";
}

function clampFontSize(value: number) {
  if (!Number.isFinite(value)) return 52;
  return Math.min(72, Math.max(28, Math.round(value)));
}

type StyleSettings = {
  style: HandwritingStyle;
  tracing: TracingMode;
  fontSize: number;
  lineHeight: number;
  paper: PaperSize;
  guide: GuideMode;
};

const DEFAULT_STYLE_SETTINGS: StyleSettings = {
  style: "print",
  tracing: "dashed",
  fontSize: 52,
  lineHeight: 2.1,
  paper: "letter",
  guide: "baseline",
};

function isOneOf<T extends string>(value: unknown, allowed: readonly T[]): value is T {
  return typeof value === "string" && (allowed as readonly string[]).includes(value);
}

function readStyleSettings(key: string): StyleSettings {
  const fallback = { ...DEFAULT_STYLE_SETTINGS };
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object") return fallback;
    const record = data as Record<string, unknown>;
    const fontSize =
      typeof record.fontSize === "number" &&
      Number.isInteger(record.fontSize) &&
      record.fontSize >= 28 &&
      record.fontSize <= 72
        ? record.fontSize
        : fallback.fontSize;
    const lineHeight =
      typeof record.lineHeight === "number" &&
      Number.isFinite(record.lineHeight) &&
      record.lineHeight >= 1.6 &&
      record.lineHeight <= 2.8
        ? record.lineHeight
        : fallback.lineHeight;
    return {
      style: isOneOf(record.style, ["print", "cursive"]) ? record.style : fallback.style,
      tracing: isOneOf(record.tracing, ["dashed", "outline", "solid"])
        ? record.tracing
        : fallback.tracing,
      fontSize,
      lineHeight,
      paper: isOneOf(record.paper, ["letter", "a4"]) ? record.paper : fallback.paper,
      guide: isOneOf(record.guide, ["baseline", "four-line"]) ? record.guide : fallback.guide,
    };
  } catch {
    return fallback;
  }
}

function writeStyleSettings(key: string, settings: StyleSettings) {
  try {
    localStorage.setItem(key, JSON.stringify(settings));
  } catch {
    // A full disk or private mode should not block the sheet.
  }
}

const styleListeners = new Set<() => void>();
const styleCache = new Map<string, StyleSettings>();

function subscribeStyleSettings(listener: () => void) {
  styleListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (!event.key?.startsWith("hm:")) return;
    styleCache.delete(event.key);
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    styleListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getStyleSettings(key: string): StyleSettings {
  const cached = styleCache.get(key);
  if (cached) return cached;
  const stored = readStyleSettings(key);
  styleCache.set(key, stored);
  return stored;
}

function updateStyleSettings(key: string, settings: StyleSettings) {
  styleCache.set(key, settings);
  writeStyleSettings(key, settings);
  styleListeners.forEach((listener) => listener());
}

const practiceSteps = [
  {
    n: "01",
    title: "Type your practice text",
    body: "Letters, words, or a short sentence.",
  },
  {
    n: "02",
    title: "Pick style and paper",
    body: "Print or cursive; dashed, outline, or solid. US Letter or A4.",
  },
  {
    n: "03",
    title: "Download PDF and write",
    body: "Use the browser print dialog at 100%.",
  },
];

export function WorksheetStudio({
  defaultText,
  showExamples = false,
  showSteps = false,
  settingsKey,
}: {
  defaultText: string;
  showExamples?: boolean;
  showSteps?: boolean;
  settingsKey: string;
}) {
  const initialText = startingText(defaultText);
  const [text, setText] = useState(initialText);
  const [example, setExample] = useState<SheetExample | null>(null);
  const settings = useSyncExternalStore(
    subscribeStyleSettings,
    () => getStyleSettings(settingsKey),
    () => DEFAULT_STYLE_SETTINGS,
  );
  const { style, tracing, fontSize, lineHeight, paper, guide } = settings;

  function saveSettings(patch: Partial<StyleSettings>) {
    updateStyleSettings(settingsKey, { ...getStyleSettings(settingsKey), ...patch });
  }

  const layout = buildWorksheetLayout({
    text,
    style,
    tracing,
    fontSize,
    lineHeight,
    paper,
    guide,
  });

  const exampleLayout = example
    ? buildWorksheetLayout({
        text: example.text,
        style: example.style,
        tracing: example.tracing,
        fontSize: example.fontSize,
        lineHeight: example.lineHeight,
        paper: example.paper,
        guide: example.guide,
      })
    : null;

  function applyExample(next: SheetExample) {
    setText(next.text);
    updateStyleSettings(settingsKey, {
      style: next.style,
      tracing: next.tracing,
      fontSize: next.fontSize,
      lineHeight: next.lineHeight,
      paper: next.paper,
      guide: next.guide,
    });
    setExample(null);
  }

  return (
    <div>
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-7 px-4 lg:grid-cols-[380px_minmax(0,1fr)] lg:px-10">
        <form className="sticker no-print relative z-20 min-w-0 bg-white p-4">
          <p className="font-caption mb-3 inline-flex rounded-full border-[2.5px] border-ink px-3 py-1 text-lg text-ink">
            * No sign-up
          </p>
          <label className="grid gap-1">
            <span className="font-extrabold">Text</span>
            <textarea
              value={text}
              rows={3}
              onChange={(event) => {
                const next = event.target.value;
                setText(next.trim().length === 0 ? initialText : next);
              }}
              className="rounded-xl border-[2.5px] border-ink px-3 py-2"
            />
          </label>

          <div className="mt-4">
            <div className="mb-1 flex items-center gap-2">
              <span className="font-extrabold">Style</span>
              <HelpTip
                label="Style help"
                text="Print: separate everyday letters. Cursive: joined letters, for schools that teach cursive."
              />
            </div>
            <div role="radiogroup" aria-label="Style" className="segment">
              {(["print", "cursive"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={style === value}
                  onClick={() => saveSettings({ style: value })}
                >
                  {value === "print" ? "Print" : "Cursive"}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <span className="mb-1 block font-extrabold">Tracing</span>
            <div role="radiogroup" aria-label="Tracing" className="segment">
              {(["dashed", "outline", "solid"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={tracing === value}
                  onClick={() => saveSettings({ tracing: value })}
                >
                  {value[0].toUpperCase() + value.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="grid gap-1">
              <label className="font-extrabold" htmlFor="font-size">
                Font size
              </label>
              <div className="flex min-h-11 overflow-hidden rounded-xl border-[2.5px] border-ink bg-white">
                <input
                  id="font-size"
                  type="number"
                  min={28}
                  max={72}
                  step={1}
                  value={fontSize}
                  onChange={(event) => {
                    saveSettings({ fontSize: clampFontSize(event.target.valueAsNumber) });
                  }}
                  className="number-step w-full min-w-0 bg-white px-3"
                />
                <span className="flex w-9 shrink-0 flex-col border-l-[2.5px] border-ink">
                  <button
                    type="button"
                    className="flex flex-1 items-center justify-center text-xs leading-none font-extrabold"
                    aria-label="Increase font size"
                    onClick={() => saveSettings({ fontSize: clampFontSize(fontSize + 1) })}
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    className="flex flex-1 items-center justify-center border-t-[2.5px] border-ink text-xs leading-none font-extrabold"
                    aria-label="Decrease font size"
                    onClick={() => saveSettings({ fontSize: clampFontSize(fontSize - 1) })}
                  >
                    ▼
                  </button>
                </span>
              </div>
            </div>
            <label className="grid gap-1">
              <span className="font-extrabold">Line height</span>
              <input
                type="number"
                min={1.6}
                max={2.8}
                step={0.1}
                value={lineHeight}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  if (Number.isFinite(next)) saveSettings({ lineHeight: next });
                }}
                className="min-h-11 rounded-xl border-[2.5px] border-ink px-3"
              />
            </label>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex items-center gap-2">
              <span className="font-extrabold">Paper</span>
              <HelpTip
                label="Paper help"
                text="Pick the paper in your printer. US Letter: 8.5 x 11 inches. A4: 210 x 297 millimeters."
              />
            </div>
            <div role="radiogroup" aria-label="Paper" className="segment">
              {(["letter", "a4"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={paper === value}
                  onClick={() => saveSettings({ paper: value })}
                >
                  {paperLabel(value)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <span className="mb-1 block font-extrabold">Guide</span>
            <div role="radiogroup" aria-label="Guide" className="segment">
              <button
                type="button"
                role="radio"
                aria-checked={guide === "baseline"}
                onClick={() => saveSettings({ guide: "baseline" })}
              >
                Baseline
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={guide === "four-line"}
                onClick={() => saveSettings({ guide: "four-line" })}
              >
                <span className="sm:hidden">Four-line</span>
                <span className="hidden sm:inline">Four-line staff</span>
              </button>
            </div>
          </div>

          {layout.omittedLineCount > 0 ? (
            <p className="mt-3 text-sm font-semibold">
              This page fits {layout.lines.length} lines. {layout.omittedLineCount}{" "}
              more did not fit.
            </p>
          ) : null}

          <button
            type="button"
            className="btn btn-ghost mt-4 w-full"
            onClick={() => {
              document.getElementById("live-preview")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            Preview
          </button>
          <p className="mt-1 text-center text-xs font-semibold text-ink/80">
            Brings the live preview into view. Does not print.
          </p>
          <button
            type="button"
            className="btn btn-sun mt-3 w-full"
            onClick={() => printSheet("live")}
          >
            Download PDF
          </button>
          <p className="mt-1 text-center text-xs font-semibold text-ink/80">
            Opens your browser print dialog.
          </p>
        </form>

        <section id="live-preview" className="sticker min-w-0 overflow-hidden bg-white">
          <div className="no-print flex flex-col items-start gap-1 px-4 pt-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            <p className="font-caption text-2xl text-coral">looks good?</p>
            <p className="text-sm font-extrabold">
              Live preview, {paperLabel(paper)}
            </p>
          </div>
          <div className="p-3">
            <ScaledSheet layout={layout} printSource sheetId="live" />
          </div>
        </section>
      </div>

      {showSteps ? (
        <section className="no-print mx-auto mt-12 max-w-[1360px] px-4 lg:px-10">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Create your own handwriting worksheets in 3 steps
          </h2>
          <ol className="mt-4 grid gap-3 lg:grid-cols-3">
            {practiceSteps.map((step) => (
              <li key={step.n} className="sticker bg-white p-4">
                <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl border-[2.5px] border-ink bg-sun font-display">
                  {step.n}
                </span>
                <h3 className="mt-3 font-display text-2xl">{step.title}</h3>
                <p className="mt-1 leading-7">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {showExamples ? (
        <section className="no-print mx-auto mt-12 max-w-[1360px] px-4 lg:px-10">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Example sheets</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sheetExamples.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="sticker flex h-full w-full items-center justify-between bg-white px-4 py-4 text-left"
                  onClick={() => setExample(item)}
                >
                  <span>
                    <span className="block text-sm font-extrabold">{item.title}</span>
                    <span className="mt-1 block text-lg font-semibold">{item.preview}</span>
                  </span>
                  <span
                    className="h-4 w-4 rounded-full border-[2.5px] border-ink"
                    style={{ background: item.dot }}
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {example && exampleLayout ? (
        <SheetModal
          title={example.title}
          layout={exampleLayout}
          actionLabel="Apply this example"
          onClose={() => setExample(null)}
          onAction={() => applyExample(example)}
        />
      ) : null}
    </div>
  );
}
