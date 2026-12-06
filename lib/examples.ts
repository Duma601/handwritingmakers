import type { GuideMode, HandwritingStyle, PaperSize, TracingMode } from "@/lib/worksheet";

export interface SheetExample {
  id: string;
  title: string;
  preview: string;
  dot: string;
  text: string;
  style: HandwritingStyle;
  tracing: TracingMode;
  fontSize: number;
  lineHeight: number;
  paper: PaperSize;
  guide: GuideMode;
}

export const sheetExamples: SheetExample[] = [
  {
    id: "letters",
    title: "Example 1",
    preview: "Aa Bb Cc...",
    dot: "#5BB8E8",
    text: "Aa Bb Cc Dd Ee Ff Gg",
    style: "print",
    tracing: "dashed",
    fontSize: 56,
    lineHeight: 2.1,
    paper: "letter",
    guide: "baseline",
  },
  {
    id: "numbers",
    title: "Example 2",
    preview: "1 2 3 4 5...",
    dot: "#FFC83D",
    text: "0 1 2 3 4 5 6 7 8 9",
    style: "print",
    tracing: "dashed",
    fontSize: 56,
    lineHeight: 2.1,
    paper: "letter",
    guide: "baseline",
  },
  {
    id: "words",
    title: "Example 3",
    preview: "the and said...",
    dot: "#45C8A0",
    text: "the and said",
    style: "print",
    tracing: "dashed",
    fontSize: 52,
    lineHeight: 2.1,
    paper: "letter",
    guide: "baseline",
  },
  {
    id: "name",
    title: "Example 4",
    preview: "Emma",
    dot: "#FFA6C9",
    text: "Emma",
    style: "print",
    tracing: "dashed",
    fontSize: 64,
    lineHeight: 2.2,
    paper: "letter",
    guide: "baseline",
  },
];

export const weeklySheets = [
  {
    id: "sentence",
    title: "Sentence sheet",
    text: "The quick brown fox jumps over the lazy dog.",
  },
  {
    id: "numbers",
    title: "Number sheet",
    text: "0 1 2 3 4 5 6 7 8 9",
  },
  {
    id: "letters",
    title: "Letter sheet",
    text: "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz",
  },
] as const;
