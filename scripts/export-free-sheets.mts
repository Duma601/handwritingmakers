/**
 * Build the six free homepage PDFs into public/pdf/.
 *
 * Rerun from the repo root:
 *   npm install --no-save playwright
 *   npx playwright install chromium
 *   npm run export:pdfs
 *
 * `next build` does not run this. If Playwright is missing and the six PDFs
 * are already committed, the script leaves them in place and exits 0.
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { weeklySheets } from "../lib/examples.ts";
import { buildWorksheetLayout, type PaperSize } from "../lib/worksheet.ts";
import { WorksheetSheet } from "../components/worksheet-sheet.tsx";

const outDir = new URL("../public/pdf/", import.meta.url);
const fileName = {
  sentence: "sentence-sheet",
  numbers: "number-sheet",
  letters: "letter-sheet",
} as const;

const targets = weeklySheets.flatMap((sheet) =>
  (["letter", "a4"] as const).map((paper) => ({
    sheet,
    paper,
    file: `${fileName[sheet.id]}-${paper}.pdf`,
  })),
);

function printCss() {
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  const start = css.indexOf("@page letter-sheet");
  if (start < 0) throw new Error("Print CSS is missing from app/globals.css");
  return css.slice(start);
}

async function andikaFace() {
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Andika&display=swap",
    { headers: { "User-Agent": "Mozilla/5.0" } },
  ).then((response) => response.text());
  const match = css.match(/url\(([^)]+\.ttf)\)/);
  if (!match) throw new Error("Could not find the Andika font file");
  const bytes = Buffer.from(await fetch(match[1]).then((response) => response.arrayBuffer()));
  return bytes.toString("base64");
}

function sheetHtml(text: string, paper: PaperSize, fontCss: string) {
  const layout = buildWorksheetLayout({
    text,
    style: "print",
    tracing: "dashed",
    fontSize: 48,
    lineHeight: 2,
    paper,
    guide: "baseline",
    watermark: false,
  });
  const body = renderToStaticMarkup(
    createElement(WorksheetSheet, { layout, printSource: true, sheetId: "export" }),
  );
  return `<!DOCTYPE html>
<html style="--font-andika: 'Andika Export'">
<head>
<meta charset="utf-8" />
<style>
@font-face { font-family: "Andika Export"; src: url(data:font/ttf;base64,${fontCss}) format("truetype"); }
${printCss()}
</style>
</head>
<body class="is-printing-sheet"><div class="print-mount">${body}</div></body>
</html>`;
}

async function main() {
  mkdirSync(outDir, { recursive: true });
  let chromium: typeof import("playwright").chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    const missing = targets.filter((target) => !existsSync(new URL(target.file, outDir)));
    if (missing.length > 0) {
      console.error("Playwright is required to create", missing.map((target) => target.file).join(", "));
      process.exit(1);
    }
    console.log("Playwright is not installed. The committed PDFs in public/pdf/ stay as they are.");
    return;
  }
  const fontCss = await andikaFace();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.emulateMedia({ media: "print" });
  for (const target of targets) {
    await page.setContent(sheetHtml(target.sheet.text, target.paper, fontCss), {
      waitUntil: "load",
    });
    await page.waitForSelector("svg text", { state: "visible" });
    await page.evaluate(() => document.fonts.ready);
    const filePath = fileURLToPath(new URL(target.file, outDir));
    await page.pdf({
      path: filePath,
      preferCSSPageSize: true,
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });
    const size = (await import("node:fs")).statSync(filePath).size;
    if (size < 20000) throw new Error(`${target.file} is only ${size} bytes`);
    console.log(target.file, size);
  }
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
