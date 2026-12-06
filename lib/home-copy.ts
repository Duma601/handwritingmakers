import { paths } from "@/lib/routes";

export const HOME_TITLE =
  "Handwriting Worksheets — Free Printable Practice Sheets";

export const HOME_DESCRIPTION =
  "Free printable handwriting worksheets for A4 and US Letter. Download practice sheets or type any text to create your own tracing page.";

export const packs = [
  {
    href: paths.letters,
    kicker: "Aa",
    tone: "bg-sky",
    title: "Letter tracing",
    detail: "Uppercase and lowercase, one letter per page.",
  },
  {
    href: paths.numbers,
    kicker: "123",
    tone: "bg-sun",
    title: "Number tracing",
    detail: "Digits 0 through 9, with clear stroke paths.",
  },
  {
    href: paths.sightWords,
    kicker: "the",
    tone: "bg-mint",
    title: "Sight words",
    detail: "Words kids already know — read, trace, then write.",
  },
  {
    href: paths.cursive,
    kicker: "ab",
    tone: "bg-grape",
    title: "Cursive",
    detail: "Joins, loops, and letters that connect.",
  },
] as const;

type TextPart = { text: string };
type LinkPart = { text: string; href: string };
export type ArticlePart = TextPart | LinkPart;

export type ArticleSection = {
  heading: string;
  paragraphs: ArticlePart[][];
};

export const articleSections: ArticleSection[] = [
  {
    heading: "What handwriting worksheets are",
    paragraphs: [
      [{ text: "Parents and teachers use handwriting worksheets when a child needs to see a letter and then make it. Each page shows a model and a blank line. A dashed model is for tracing. A solid model is for copying. The page is done when the pencil has followed the model and then tried the same line alone." }],
      [{ text: "Useful handwriting worksheets do three jobs and then stop. They show the shape, hold it on a baseline, and leave room for another try. They are not a reading lesson or a spelling test. A word the child cannot read makes the hand and the memory compete." }],
      [{ text: "Print pages keep letters apart. Cursive pages join them. Number pages stay with 0 through 9. A sight-word page uses only words the child already says. One skill per page is the rule. Mixing a new script, a new spelling, and a new reading task teaches none of them." }],
      [{ text: "Pick a prepared alphabet for an obvious next letter: c, o, a, and d, or l, t, h, and b. Pick your own line for a name, this week's spelling list, or one sentence from the book you just closed. Keep it short enough to finish." }],
      [{ text: "One page is the session. These handwriting worksheets work better as one careful sitting than as a stack. The model must be large enough to see where the stroke starts. Book-sized type is for reading. A practice model is closer to the height of a finger. Save the finished page. A month of them shows whether the baseline steadied." }],
    ],
  },
  {
    heading: "What to practice at different ages",
    paragraphs: [
      [{ text: "Age is a rough guide. Hands grow at different speeds, and a school's script comes before a generic sheet. Match handwriting worksheets to the child in front of you. The ranges below are home starting points from about four to twelve." }],
      [{ text: "From about four to five, stay with the hand. Large curves, straight lines, and the first letters of the name are enough. Use a thick pencil, paper that does not slide, and a stop when the grip tightens. A full alphabet of handwriting worksheets is too much. Ten minutes is a long sitting." }],
      [{ text: "From about five to seven, print letters and the digits 0 through 9 belong on handwriting worksheets for regular practice. c, o, a, and d share a round start. l, t, h, and b share a tall stick. Put digits on their own page, because a reversed 3, 5, or 7 is easier to fix now. Add a sight word only when the child already reads it. Give b and d different days so the child is not choosing between two mirrors." }],
      [{ text: "From about seven to nine, print should get smaller and steadier. Add cursive when the school teaches it, after print letters sit on the line. Four to six words is a full line. If one letter is unclear, trace it alone, then return to words. At this age, handwriting worksheets should look like the school script." }],
      [{ text: "From about nine to twelve, notes and spelling tests still need a readable hand. A short paragraph with an even baseline is the right drill. Skip fancy letters. If a reader has to guess a word, practice the failed letter and stop. Older students rarely need a daily alphabet. Ten minutes on a sentence from their own work is enough." }],
    ],
  },
  {
    heading: "How to set the printer to the right paper size",
    paragraphs: [
      [{ text: "Match the file to the paper in the tray before you print handwriting worksheets. US Letter is 8.5 by 11 inches. A4 is 210 by 297 millimeters. Print at 100 percent, also called Actual Size. Do not choose Fit to Page or Shrink to Fit. Squeezed handwriting worksheets are hard to trace." }],
      [{ text: "Check the size twice. The free downloads here are separate Letter and A4 files, and the preview on this page offers the same choice. Then check the printer dialog: paper size, portrait, and scale. Letter paper with an A4 file clips the last line or shrinks the page." }],
      [{ text: "Leave the margins alone. The tracing area already sits inside a normal printer. Extra tweaks crop the top line. Print on one side so the back stays free. These handwriting worksheets do not need a custom margin." }],
      [{ text: "Measure one sample before a class set. Letter's long edge should be 11 inches. A4's long edge should be 297 millimeters. Black ink is enough. Paper near 24 lb, or 90 to 120 gsm, keeps the pencil from denting the next sheet. If school uses A4 and home uses Letter, pick one size for the week. Fix the scale before you print a class set of handwriting worksheets." }],
    ],
  },
  {
    heading: "Whether print or cursive comes first, and why",
    paragraphs: [
      [{ text: "Print comes first for almost every child learning beside a typical school. Separate letters show where a stroke starts and ends. Cursive hides those starts inside the join. If a clear a, o, or d is still missing, joining them hides the mistake. Early handwriting worksheets should stay with print until those letters are reliable." }],
      [{ text: "Most schools in the United States add cursive around second or third grade, often near ages seven to nine. Some teach it from the first year. Follow the school's script. A second script at home fights the one the teacher marks." }],
      [{ text: "Trust the baseline, not the birthday. When print letters sit on the line, stay a similar size, and stop reversing, cursive is reasonable. A few weeks of clean print beat an early page of loops. Those weeks still belong on handwriting worksheets that show one letter group at a time." }],
      [{ text: "Start cursive with c, a, d, g, and o. Add loops and capitals after those joins are steady. One word is enough at first. Keep print and cursive on different pages. The first cursive words can be cat, dad, add, and good, one week of handwriting worksheets and no longer." }],
    ],
  },
  {
    heading: "How to sit with a child and use one printed sheet",
    paragraphs: [
      [{ text: "Sit beside the child, on the writing-hand side. You need to see the pencil tip. Across the table the page is upside down. Keep one sheet on the desk. These handwriting worksheets are that single page, not a pile to finish." }],
      [{ text: "Tape a sliding sheet. Light should fall on the model. A sharp pencil with a fairly soft lead, such as HB or B, makes a visible line. A short pencil suits a small hand. Show the grip once, then let go. The pencil rests on the middle finger, the thumb and index finger guide it, and the wrist stays loose." }],
      [{ text: "Tracing counts only when the child moves the pencil. Trace the dashed model, then copy the word on the blank line. Correct one thing on the handwriting worksheets: the start, the size, or the baseline." }],
      [{ text: "Stop while the writing still looks careful. For most children, one sheet and about ten minutes is the session. Praise a specific line. Keep finished handwriting worksheets in a folder so last month can sit beside today." }],
    ],
  },
];

export const homeFaqs = [
  {
    question: "Are the handwriting worksheets free?",
    answer:
      "Yes. You can print worksheets for personal study at no charge, and you do not need an account or an email signup. Non-profit classroom use is free as well.",
  },
  {
    question: "Can I use the worksheets commercially?",
    answer:
      "Personal study and non-profit classroom use are free. Reselling, bundling, or using the PDFs in a paid product is not allowed. Commercial bulk use needs permission from the site.",
  },
  {
    question: "Which fonts do the sheets use?",
    answer:
      "Print practice uses Andika. Cursive practice uses Edu SA Hand, the cursive face of the Edu SA school fonts. Both are under the SIL Open Font License and come from Google Fonts. No paid font files are included.",
  },
  {
    question: "What paper sizes can I print?",
    answer:
      "Each sheet is laid out for US Letter (8.5 by 11 inches) or A4 (210 by 297 millimeters). The print rule uses that real page size, so you do not hand-tune the margins to make the tracing fit.",
  },
  {
    question: "Can I use my own custom text?",
    answer:
      "Yes. A sheet can trace a letter, a name, a spelling word, or a short sentence you choose. The tool starts from sample text, so the page does not open as an empty box.",
  },
  {
    question: "Do I need to change printer settings?",
    answer:
      "Choose the same paper size you picked for the sheet, and leave scaling at 100 percent. The page is already A4 or US Letter. You should not need to adjust margins by hand.",
  },
  {
    question: "Can a teacher print a class set?",
    answer:
      "Yes, for a non-profit classroom. Printing copies for your own students is classroom use. Selling those copies, or placing the files in a paid product, is not allowed.",
  },
] as const;
