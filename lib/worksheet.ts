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

export interface WorksheetInput {
  text: string;
  style: HandwritingStyle;
  tracing: TracingMode;
  /** CSS pixels for the tracing glyphs. */
  fontSize: number;
  /** Unitless multiplier. Row height is fontSize × lineHeight. */
  lineHeight: number;
  paper: PaperSize;
  /** Omit to keep the watermark on. */
  watermark?: boolean;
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
  paint: TracingPaint;
  paper: PaperSize;
  /** Value for the CSS @page size descriptor: "letter" or "A4". */
  pageSize: "letter" | "A4";
  pageWidth: string;
  pageHeight: string;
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

/**
 * Turn worksheet settings into geometry the sheet component can paint.
 * Components do not measure text themselves.
 */
export function buildWorksheetLayout(input: WorksheetInput): WorksheetLayout {
  const style = styleOrDefault(input.style);
  const tracing = tracingOrDefault(input.tracing);
  const paper = paperOrDefault(input.paper);
  const spec = PAPERS[paper];
  const fontSizePx = clamp(input.fontSize, 28, 72, 52);
  const lineHeight = clamp(input.lineHeight, 1.6, 2.8, 2.1);
  const rowHeightPx = Math.round(fontSizePx * lineHeight);
  const baselinePx = Math.round(rowHeightPx * 0.7);
  const contentWidthPx = Math.round((spec.widthMm - SIDE_MM * 2) * PX_PER_MM);
  const contentHeightPx = Math.round(
    (spec.heightMm - TOP_MM - FOOTER_MM) * PX_PER_MM,
  );
  const maxChars = Math.max(4, Math.floor(contentWidthPx / (fontSizePx * 0.58)));
  const wrapped = wrapText(resolveText(input.text), maxChars);
  const maxLines = Math.max(1, Math.floor(contentHeightPx / rowHeightPx));
  const lines = wrapped.slice(0, maxLines).map((text, index) => ({
    id: `line-${index + 1}`,
    text,
  }));
  const watermarkEnabled = input.watermark ?? DEFAULT_WATERMARK_SWITCH.enabled;

  return {
    style,
    tracing,
    paint: tracingPaint(tracing),
    paper,
    pageSize: spec.pageSize,
    pageWidth: spec.pageWidth,
    pageHeight: spec.pageHeight,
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
    omittedLineCount: Math.max(0, wrapped.length - lines.length),
    watermark: {
      enabled: watermarkEnabled,
      text: WATERMARK_TEXT,
    },
  };
}

// TODO(batch mode): many lines, one page each. Not implemented.
// TODO(save template): persist text, style, tracing, size, and paper. Not implemented.
// TODO(remove watermark): no removal flow. WatermarkSwitch stays default on. Not implemented.
