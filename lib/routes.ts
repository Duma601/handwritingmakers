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
  privacy: "/privacy/",
  terms: "/terms/",
} as const;

export const publicPaths = [
  paths.home,
  paths.generator,
  paths.nameTracing,
  paths.letters,
  paths.numbers,
  paths.sightWords,
  paths.cursive,
  paths.byGrade,
  paths.about,
  paths.privacy,
  paths.terms,
] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path}`;
}
