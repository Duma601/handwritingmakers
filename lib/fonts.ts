// Andika — SIL OFL — source: Google Fonts
// Edu SA Hand — SIL OFL — source: Google Fonts
// Edu SA Hand is the cursive face in the Edu SA school fonts.
// Google Fonts does not publish a family named only "Edu SA".
// Fredoka — SIL OFL — source: Google Fonts
// Nunito — SIL OFL — source: Google Fonts
// Caveat — SIL OFL — source: Google Fonts
import { Andika, Caveat, Edu_SA_Hand, Fredoka, Nunito } from "next/font/google";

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

export const fredoka = Fredoka({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fredoka",
});

export const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-nunito",
});

export const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});
