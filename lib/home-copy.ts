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
      [{ text: "Parents and teachers use handwriting worksheets when a child needs to see a letter and then make it. Each of these handwriting worksheets shows a model and a blank line under it. A dashed model is for tracing. A solid model is for copying. The page is done when the pencil has followed the model and then tried the same line alone." }],
      [{ text: "Useful handwriting worksheets do three jobs and then stop. They show the shape, they hold that shape on a baseline, and they leave room for another try. They are not a reading lesson and not a spelling test. A word the child cannot read makes the hand and the memory compete, and both do a worse job." }],
      [{ text: "Print pages keep letters apart. Cursive pages join them. Number pages stay with the digits 0 through 9. A sight-word page uses only words the child already says. One skill per page is the rule on these handwriting worksheets. Mixing a new script, a new spelling, and a new reading task teaches none of them well." }],
      [{ text: "Pick a prepared alphabet for an obvious next letter: the round group c, o, a, and d, or the tall group l, t, h, and b. Pick your own line for a personal reason, such as the child's name, this week's spelling list, or one sentence from the book you just closed. Keep it short enough to finish. A half-finished line teaches hurry, not the letter." }],
      [{ text: "One page is the session. These handwriting worksheets work better as one careful sitting than as a stack. The model must be large enough to see where the stroke starts. Book-sized type is for reading. A practice model is closer to the height of a finger. Save finished handwriting worksheets. A month of them shows whether the baseline steadied and whether the same letter still turns around." }],
    ],
  },
  {
    heading: "What to practice at different ages",
    paragraphs: [
      [{ text: "Age is a rough guide, not a grade. Hands grow at different speeds, and a school's script comes before generic handwriting worksheets. Use the ranges below as home starting points from about four to twelve. Match handwriting worksheets to the child in front of you, not to a birthday on a chart." }],
      [{ text: "From about four to five, stay with the hand. Large curves, straight lines, and the first letters of the name are enough. Use a thick pencil, paper that does not slide, and a stop when the grip tightens. A full alphabet of handwriting worksheets is too much. Ten minutes is a long sitting. The aim is a calm start." }],
      [{ text: "From about five to seven, print letters and the digits 0 through 9 belong in regular practice. Group letters that share a stroke. c, o, a, and d share a round start. l, t, h, and b share a tall stick. Put digits on their own handwriting worksheets, because a reversed 3, 5, or 7 is easier to fix now than later. Add a sight word only when the child already reads it. An unknown word trains the hand and does not teach the word." }],
      [{ text: "From about seven to nine, print should get smaller and steadier. Add cursive when the school teaches it, after print letters sit on the line. Start with simple joins, then loops, then capitals. Four to six words is a full line. If one letter is still unclear, trace it alone, then return to words. At this age, handwriting worksheets should look like the school script, not a decorative alphabet." }],
      [{ text: "From about nine to twelve, notes and spelling tests still need a readable hand, even when other work is typed. A short paragraph with even size and a real baseline is the right drill. Skip fancy letters. If a reader has to guess a word, practice the failed letter on its own line and stop. Older students rarely need a daily alphabet. Use a sentence from their own work for about ten minutes. Handwriting worksheets are a short repair then, not a second school day." }],
    ],
  },
  {
    heading: "How to set the printer to the right paper size",
    paragraphs: [
      [{ text: "Match the file to the paper in the tray before you print handwriting worksheets. US Letter is 8.5 by 11 inches. A4 is 210 by 297 millimeters. Download or build the sheet in one of those sizes, then print at 100 percent, also called Actual Size, on that same paper. Do not choose Fit to Page, Shrink to Fit, or a custom scale. Those options squeeze the model, and a squeezed model is hard to trace." }],
      [{ text: "Check handwriting worksheets twice. The free downloads here are separate Letter and A4 files, and the preview on this page offers the same choice. Then check the printer dialog: paper size, portrait, and scale. Letter paper with an A4 file clips the last line or shrinks the page. Either change ruins yesterday's spacing. Reprint one of the handwriting worksheets after you fix the dialog, and compare it with a ruler before you trust the stack." }],
      [{ text: "Leave the margins alone. The tracing area and the blank line already sit inside a normal printer's printable region. Extra tweaks crop the top line or push the last line off the page. Print these handwriting worksheets on one side so the back stays free for a second try. They do not need a custom margin to fit." }],
      [{ text: "Measure handwriting worksheets before a class set. Letter's long edge should be 11 inches. A4's long edge should be 297 millimeters. If it is not, the scale is not 100 percent. Fix that before twenty copies. Black ink on white or cream paper is enough. Paper near 24 lb, or 90 to 120 gsm, keeps the pencil from denting the next sheet. Very smooth paper lets the pencil skate, so a little tooth is better. If school uses A4 and home uses Letter, pick one and stay with it for the week. Handwriting worksheets only help when today's line is the same size as yesterday's." }],
    ],
  },
  {
    heading: "Whether print or cursive comes first, and why",
    paragraphs: [
      [{ text: "Print comes first for almost every child learning at home beside a typical school. Separate letters show where a stroke starts and ends. Cursive hides those starts inside the join. If a clear a, o, or d is still missing, joining them hides the mistake. Early handwriting worksheets should stay with print until those separate letters are reliable." }],
      [{ text: "Most schools in the United States start with print and add cursive around second or third grade, often near ages seven to nine. Some programs teach cursive from the first year. Follow the school's script. Home practice should use the letters the child must write in class. A second script at the kitchen table fights the one the teacher marks. In that case, handwriting worksheets at home should use the school script only." }],
      [{ text: "Trust the baseline, not the birthday. When print letters sit on the line, stay a similar size, and stop reversing every day, cursive is reasonable. Until then, print is the better page. A few weeks of clean print beat an early page of loops. Those weeks still belong on handwriting worksheets that show one letter group at a time." }],
      [{ text: "Start cursive with joins that barely change the letter, such as c, a, d, g, and o. Add loops and capitals after those joins are steady. One word is enough on the first cursive pages. A full sentence too soon becomes a tangle, and the ending gets rushed. Keep the scripts on different pages. The hand needs one rule for the whole page. Handwriting worksheets that switch from print to cursive halfway down hide which rule failed." }],
    ],
  },
  {
    heading: "How to sit with a child and use one printed sheet",
    paragraphs: [
      [{ text: "Sit beside the child, on the writing-hand side, not across the table. You need to see the pencil tip and the start of each letter. Across the table the page is upside down, and the correction arrives after the stroke. Keep one of the handwriting worksheets on the desk. They work as that single page, not as a pile to finish." }],
      [{ text: "Set the page before the pencil moves. Tape a sliding sheet, or use a mat with some grip. Light should fall on the model, not into the child's eyes. A sharp pencil with a fairly soft lead, such as HB or B, makes a line the child can see. A short pencil suits a small hand better than a new full-length one. Show the grip once, then let go. The pencil rests on the middle finger. The thumb and index finger guide it. The wrist stays loose. This setup matters more than a thicker stack of handwriting worksheets." }],
      [{ text: "Tracing counts only when the child moves the pencil. Steering the hand makes a neat page and teaches nothing. Trace the dashed model slowly. Say the letter name at the start of a stroke if that helps the child remember where to begin. Then copy the same word on the blank line. Correct one thing on the handwriting worksheets: the start, the size, or the baseline. Several corrections at once make the next line worse." }],
      [{ text: "Stop while the writing still looks careful. A tired hand drifts, and the next page copies the drift. For most children, one sheet and about ten minutes is the session. Praise a specific line. Keep finished handwriting worksheets in a folder so last month can sit beside today. Repeat a sheet only if the first try was unfinished, not if fatigue made it messy. A fresh page tomorrow beats a second tired pass tonight." }],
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
