import { paths } from "@/lib/routes";

export const HOME_TITLE =
  "Handwriting Worksheets — Free Printable Practice Sheets (A4 & Letter)";

export const HOME_DESCRIPTION =
  "Free printable handwriting worksheets and tracing sheets for print and cursive. Practice letters, numbers, and sight words on real A4 and US Letter paper.";

export const categories = [
  {
    href: paths.letters,
    label: "Letter tracing worksheets",
    detail: "Uppercase and lowercase print letters.",
  },
  {
    href: paths.numbers,
    label: "Number tracing worksheets",
    detail: "Digits from 0 through 9.",
  },
  {
    href: paths.sightWords,
    label: "Sight word worksheets",
    detail: "Words the reader already knows.",
  },
  {
    href: paths.cursive,
    label: "Cursive handwriting worksheets",
    detail: "Joined letters for schools that teach cursive.",
  },
  {
    href: paths.byGrade,
    label: "Handwriting worksheets by grade",
    detail: "A starting point from the early years upward.",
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
      [
        {
          text: "A handwriting worksheet is a printed page that shows a model and leaves room to copy it by hand. The model may be a letter, a number, a word, or a short sentence. A tracing sheet uses a lighter model, so a pencil can follow the shape before the writer tries the line alone. Parents, tutors, and teachers use these pages because handwriting is a motor skill. Short sessions on paper do more than one long sitting.",
        },
      ],
      [
        {
          text: "The page has three jobs. It shows the shape you want, it holds that shape on a baseline, and it leaves a blank line for another try. Print sheets keep letters separate. Cursive sheets join them into words. Early practice also needs digits and a few words the child can already read. One skill per page is enough. A sheet that mixes a new script with new spelling and new reading is too busy to teach any of them well.",
        },
      ],
      [
        {
          text: "Prepared alphabets are useful, and so is text you choose. A spelling list, a name, or a sentence from a familiar book gives the hand a reason to finish the line. Keep those lines short. A line the writer cannot finish teaches speed, not the shape of the letter.",
        },
      ],
    ],
  },
  {
    heading: "What to practice by age",
    paragraphs: [
      [
        {
          text: "Age is only a guide. Hands grow at different speeds, and a script the school already uses should come before a generic sheet.",
        },
      ],
      [
        {
          text: "From about three to five, stay with the hand itself. Large curves, straight lines, and the first letters of the child's name are enough. A thick pencil, paper that does not slide, and a stop when the grip tightens will do more than a full alphabet. The aim is a calm start.",
        },
      ],
      [
        {
          text: "From about five to seven, print letters and the digits 0 through 9 belong in daily practice. Group letters that share a stroke. The letters c, o, a, and d share a round start. The letters l, t, h, and b share a tall stick. Numbers need their own lines, because a reversed 3, 5, or 7 is easier to fix now than later. Put a sight word on the page only when the child already reads it. Copying an unknown word trains the hand and does not teach the word.",
        },
      ],
      [
        {
          text: "From about seven to nine, print should get smaller and steadier. Add cursive when the school teaches it, after print letters sit on the line. Start with simple joins, then loops and capitals. Four to six words is a full line. If one letter is still unclear, trace that letter alone, then go back to words.",
        },
      ],
      [
        {
          text: "From about nine to twelve, notes, labels, and spelling tests still depend on handwriting, even when other work is typed. A short paragraph with even size and a real baseline is the right drill. Skip decorative letters. If a reader has to guess a word, isolate the letter that failed, then stop once the line is clear.",
        },
      ],
      [
        {
          text: "Older students rarely need a daily alphabet. A sheet still helps when notes are hard to read, when a signature is taking shape, or when a second script is new. Use a sentence from their own work, and keep the sitting near ten minutes.",
        },
      ],
    ],
  },
  {
    heading: "How to use tracing sheets",
    paragraphs: [
      [
        {
          text: "Print at the real paper size. Build the sheet as A4 or US Letter, then print at 100 percent on that same paper. Do not shrink it to fit, and do not let the printer change the size. A large model becomes cramped if the page is scaled, and a cramped model is hard to trace. Margins and the footer are already part of the layout, so the print dialog should not need hand-tuned margins.",
        },
      ],
      [
        {
          text: "Set the page straight. Trace the light model slowly, then write the same word on the next blank line. Saying the letter name at the start of a stroke helps some children remember where to begin. One page a day is enough at home. Two careful lines beat a hurried page.",
        },
      ],
      [
        {
          text: "Show the pencil grip once, then let go. Tracing counts only when the writer moves the pencil. Correct one thing on a line: the start of the letter, the size, or the baseline. Several corrections at once make the next line worse.",
        },
      ],
      [
        {
          text: "Save finished pages. A child cannot feel the change from Monday to Tuesday, but a month of sheets shows it. Retire a letter once it is reliable, and add the next one. That is what custom text is for. The ",
        },
        { text: "handwriting worksheet generator", href: paths.generator },
        {
          text: " will take a line of your own, in print or cursive, with a dashed, outline, or solid model. The ",
        },
        { text: "name tracing generator", href: paths.nameTracing },
        {
          text: " will do the same for a first name, a last name, or both. Those pages are still being finished. Until then, the categories above point to letters, numbers, sight words, cursive, and practice by grade. The sheets are extra practice for personal study or a non-profit classroom. They do not replace the script a school already teaches.",
        },
      ],
      [
        {
          text: "Stop while the writing still looks careful. A tired hand drifts off the line, and the next page copies that drift. Use a sharp pencil, keep the light even, and leave the small site name in the blank footer. It stays clear of the tracing.",
        },
      ],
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
