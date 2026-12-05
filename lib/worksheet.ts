export const DEFAULT_WORKSHEET_TEXT =
  "The quick brown fox jumps over the lazy dog.";

export const WATERMARK_TEXT = "handwritingmakers.com";

/** Watermark switch. Default is on. Removal is not implemented. */
export interface WatermarkSwitch {
  enabled: boolean;
}

export const DEFAULT_WATERMARK_SWITCH: WatermarkSwitch = {
  enabled: true,
};

export type HandwritingStyle = "print" | "cursive";
export type TracingMode = "dashed" | "outline" | "solid";
export type PaperSize = "letter" | "a4";
export type GuideMode = "baseline" | "four-line";

export interface WorksheetInput {
  text: string;
  style: HandwritingStyle;
  tracing: TracingMode;
  /** CSS pixels for the tracing glyphs. */
  fontSize: number;
  /** Unitless multiplier. Row height is fontSize × lineHeight. */
  lineHeight: number;
  paper: PaperSize;
  /** Baseline is one dashed line. Four-line adds top, mid, and descender. */
  guide?: GuideMode;
  /** Omit to keep the watermark on. */
  watermark?: boolean;
}

export interface GuideLine {
  id: string;
  y: number;
  /** Middle staff lines are dashed. The top and bottom lines are solid. */
  dashed: boolean;
}

export interface TracingPaint {
  glyphFill: string;
  glyphOpacity: number;
  stroke: string;
  strokeWidth: number;
  /** Null means a solid stroke. */
  strokeDasharray: string | null;
  baselineStroke: string;
  baselineDasharray: string;
}

export interface WorksheetLine {
  id: string;
  text: string;
}

export interface WorksheetLayout {
  style: HandwritingStyle;
  tracing: TracingMode;
  guide: GuideMode;
  guideLines: GuideLine[];
  paint: TracingPaint;
  paper: PaperSize;
  /** Value for the CSS @page size descriptor: "letter" or "A4". */
  pageSize: "letter" | "A4";
  pageWidth: string;
  pageHeight: string;
  pageWidthPx: number;
  pageHeightPx: number;
  fontSizePx: number;
  lineHeight: number;
  rowHeightPx: number;
  baselinePx: number;
  contentWidthPx: number;
  contentHeightPx: number;
  sideMargin: string;
  topMargin: string;
  footerHeight: string;
  /** CSS variable set by next/font. The sheet only reads it. */
  fontCssVariable: "--font-andika" | "--font-edu-sa";
  lines: WorksheetLine[];
  omittedLineCount: number;
  watermark: WatermarkSwitch & { text: typeof WATERMARK_TEXT };
}

const PX_PER_MM = 96 / 25.4;

const PAPERS = {
  letter: {
    widthMm: 215.9,
    heightMm: 279.4,
    pageWidth: "8.5in",
    pageHeight: "11in",
    pageSize: "letter",
  },
  a4: {
    widthMm: 210,
    heightMm: 297,
    pageWidth: "210mm",
    pageHeight: "297mm",
    pageSize: "A4",
  },
} as const;

const SIDE_MM = 16;
const TOP_MM = 14;
const FOOTER_MM = 14;

function clamp(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function resolveText(text: string): string {
  const normalized = text.replace(/\r\n/g, "\n").trim().slice(0, 2000);
  return normalized.length > 0 ? normalized : DEFAULT_WORKSHEET_TEXT;
}

function wrapParagraph(paragraph: string, maxChars: number): string[] {
  const words = paragraph.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  const pushHard = (word: string) => {
    let rest = word;
    while (rest.length > maxChars) {
      lines.push(rest.slice(0, maxChars));
      rest = rest.slice(maxChars);
    }
    current = rest;
  };

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars) {
      current = next;
      continue;
    }
    if (current) lines.push(current);
    if (word.length > maxChars) pushHard(word);
    else current = word;
  }

  if (current) lines.push(current);
  return lines;
}

function wrapText(text: string, maxChars: number): string[] {
  const lines = text
    .split("\n")
    .flatMap((paragraph) => wrapParagraph(paragraph, maxChars));
  return lines.length > 0 ? lines : [DEFAULT_WORKSHEET_TEXT];
}

function tracingPaint(mode: TracingMode): TracingPaint {
  const baseline = {
    baselineStroke: "#c8c8c8",
    baselineDasharray: "6 5",
  };

  if (mode === "outline") {
    return {
      glyphFill: "#e4e4e4",
      glyphOpacity: 0.45,
      stroke: "#8d8d8d",
      strokeWidth: 1.6,
      strokeDasharray: null,
      ...baseline,
    };
  }

  if (mode === "solid") {
    return {
      glyphFill: "#d2d2d2",
      glyphOpacity: 1,
      stroke: "#bcbcbc",
      strokeWidth: 1.2,
      strokeDasharray: null,
      ...baseline,
    };
  }

  return {
    glyphFill: "#d6d6d6",
    glyphOpacity: 1,
    stroke: "#8a8a8a",
    strokeWidth: 1.35,
    strokeDasharray: "3 2.4",
    ...baseline,
  };
}

function styleOrDefault(style: HandwritingStyle): HandwritingStyle {
  return style === "cursive" ? "cursive" : "print";
}

function tracingOrDefault(tracing: TracingMode): TracingMode {
  if (tracing === "outline" || tracing === "solid" || tracing === "dashed") {
    return tracing;
  }
  return "dashed";
}

function paperOrDefault(paper: PaperSize): PaperSize {
  return paper === "a4" ? "a4" : "letter";
}

function guideOrDefault(guide: GuideMode | undefined): GuideMode {
  return guide === "four-line" ? "four-line" : "baseline";
}

// Ink height of x, v, and the other flat lowercase bodies, divided by the
// font size. Measured in the browser from the loaded face at 200px:
// Andika "v"/"x" ascent 99.6 and descent 0; Edu SA Hand "v"/"x" ascent
// 108.2 and descent 0. Round letters overshoot that box by about one percent.
const X_HEIGHT_RATIO = {
  print: 99.6 / 200,
  cursive: 108.2 / 200,
} as const;

function xHeightPx(fontSizePx: number, style: HandwritingStyle): number {
  const ratio = style === "cursive" ? X_HEIGHT_RATIO.cursive : X_HEIGHT_RATIO.print;
  return Math.round(fontSizePx * ratio * 10) / 10;
}

function buildGuideLines(
  guide: GuideMode,
  baselinePx: number,
  fontSizePx: number,
  style: HandwritingStyle,
): GuideLine[] {
  if (guide !== "four-line") {
    return [{ id: "baseline", y: baselinePx, dashed: true }];
  }
  // The third line is the writing baseline. The middle band is the x-height,
  // so a, e, o, u, r, and v fill that cell. The ascender and descender bands
  // use that same height.
  const gap = xHeightPx(fontSizePx, style);
  const y = (value: number) => Math.round(value * 10) / 10;
  return [
    { id: "top", y: y(baselinePx - gap * 2), dashed: false },
    { id: "mid", y: y(baselinePx - gap), dashed: true },
    { id: "baseline", y: y(baselinePx), dashed: true },
    { id: "descender", y: y(baselinePx + gap), dashed: false },
  ];
}

function placeBaseline(
  rowHeightPx: number,
  fontSizePx: number,
  style: HandwritingStyle,
  guide: GuideMode,
): number {
  let baselinePx = Math.round(rowHeightPx * 0.7);
  if (guide !== "four-line") return baselinePx;
  const gap = xHeightPx(fontSizePx, style);
  const min = Math.ceil(gap * 2);
  const max = Math.floor(rowHeightPx - gap);
  if (max >= min) baselinePx = Math.min(max, Math.max(min, baselinePx));
  return baselinePx;
}

/**
 * Turn worksheet settings into geometry the sheet component can paint.
 * Components do not measure text themselves.
 */
export function buildWorksheetLayout(input: WorksheetInput): WorksheetLayout {
  const style = styleOrDefault(input.style);
  const tracing = tracingOrDefault(input.tracing);
  const guide = guideOrDefault(input.guide);
  const paper = paperOrDefault(input.paper);
  const spec = PAPERS[paper];
  const fontSizePx = clamp(input.fontSize, 28, 72, 52);
  const lineHeight = clamp(input.lineHeight, 1.6, 2.8, 2.1);
  const rowHeightPx = Math.round(fontSizePx * lineHeight);
  const baselinePx = placeBaseline(rowHeightPx, fontSizePx, style, guide);
  const contentWidthPx = Math.round((spec.widthMm - SIDE_MM * 2) * PX_PER_MM);
  const contentHeightPx = Math.round(
    (spec.heightMm - TOP_MM - FOOTER_MM) * PX_PER_MM,
  );
  const maxChars = Math.max(4, Math.floor(contentWidthPx / (fontSizePx * 0.58)));
  const wrapped = wrapText(resolveText(input.text), maxChars);
  const maxLines = Math.max(1, Math.floor(contentHeightPx / rowHeightPx));
  // Repeat the wrapped text until the page is full. Overflow still reports
  // how many source lines did not fit.
  const lineTexts: string[] = [];
  let omittedLineCount = 0;
  if (wrapped.length > maxLines) {
    lineTexts.push(...wrapped.slice(0, maxLines));
    omittedLineCount = wrapped.length - maxLines;
  } else {
    while (lineTexts.length < maxLines) {
      lineTexts.push(wrapped[lineTexts.length % wrapped.length]);
    }
  }
  const lines = lineTexts.map((text, index) => ({
    id: `line-${index + 1}`,
    text,
  }));
  const watermarkEnabled = input.watermark ?? DEFAULT_WATERMARK_SWITCH.enabled;

  return {
    style,
    tracing,
    guide,
    guideLines: buildGuideLines(guide, baselinePx, fontSizePx, style),
    paint: tracingPaint(tracing),
    paper,
    pageSize: spec.pageSize,
    pageWidth: spec.pageWidth,
    pageHeight: spec.pageHeight,
    pageWidthPx: Math.round(spec.widthMm * PX_PER_MM),
    pageHeightPx: Math.round(spec.heightMm * PX_PER_MM),
    fontSizePx,
    lineHeight,
    rowHeightPx,
    baselinePx,
    contentWidthPx,
    contentHeightPx,
    sideMargin: `${SIDE_MM}mm`,
    topMargin: `${TOP_MM}mm`,
    footerHeight: `${FOOTER_MM}mm`,
    fontCssVariable: style === "cursive" ? "--font-edu-sa" : "--font-andika",
    lines,
    omittedLineCount,
    watermark: {
      enabled: watermarkEnabled,
      text: WATERMARK_TEXT,
    },
  };
}

// TODO(batch mode): many lines, one page each. Not implemented.
// TODO(save template): persist text, style, tracing, size, and paper. Not implemented.
// TODO(remove watermark): no removal flow. WatermarkSwitch stays default on. Not implemented.
