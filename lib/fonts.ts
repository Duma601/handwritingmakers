// Andika — SIL OFL — source: Google Fonts
// Edu SA Hand — SIL OFL — source: Google Fonts
// Edu SA Hand is the cursive face in the Edu SA school fonts.
// Google Fonts does not publish a family named only "Edu SA".
import { Andika, Edu_SA_Hand } from "next/font/google";

export const andika = Andika({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
  variable: "--font-andika",
});

export const eduSa = Edu_SA_Hand({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  variable: "--font-edu-sa",
});
