export const SITE_ORIGIN = "https://handwritingmakers.com";

/**
 * English paths. A later locale can prefix these same paths (/es/, /de/)
 * without renaming them. This slice does not translate any page.
 */
export const paths = {
  home: "/",
  generator: "/handwriting-worksheet-generator/",
  nameTracing: "/name-tracing-generator/",
  letters: "/worksheets/letters/",
  numbers: "/worksheets/numbers/",
  sightWords: "/worksheets/sight-words/",
  cursive: "/worksheets/cursive/",
  byGrade: "/worksheets/by-grade/",
  about: "/about/",
  contact: "/contact/",
  privacy: "/privacy/",
  terms: "/terms/",
  disclaimer: "/disclaimer/",
} as const;

/** Indexable pages. Number and sight-word placeholders stay out of the sitemap. */
export const officialPaths = [
  paths.home,
  paths.generator,
  paths.nameTracing,
  paths.letters,
  paths.cursive,
  paths.about,
  paths.contact,
  paths.privacy,
  paths.terms,
  paths.disclaimer,
] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path}`;
}
