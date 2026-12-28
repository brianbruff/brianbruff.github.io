/**
 * Every outbound URL for the site lives here and nowhere else.
 *
 * Anything set to null renders as plain text instead of a link, so an
 * unconfirmed URL can never ship as a broken or invented one. Fill one in and
 * the markup picks it up on the next build.
 */
export const links = {
  github: "https://github.com/brianbruff",
  blog: "/blog/",
  resume: "/resume/",
  email: "mailto:b@briankeating.net",

  zeus: "https://github.com/abhishekprakash22/zeus",
  linkedin: "https://www.linkedin.com/in/brianbruff/",
}

/** Chapters of the homepage scroll story, in order. */
export const chapters = [
  { key: "hero", label: "Orbit" },
  { key: "journey", label: "Journey" },
  { key: "work", label: "Orchestration" },
  { key: "open-source", label: "Open source" },
  { key: "commodity", label: "Commodity" },
]

/**
 * Header navigation.
 *
 * The same three links in the same places on every page, homepage included.
 * The homepage's chapters are not here: they only mean anything on the story,
 * and the signal rail already links to each of them.
 *
 * `partiallyActive` marks Writing as current on a post as well as on the
 * index. Home is deliberately without it, or every page would claim to be
 * home.
 */
export const siteNav = [
  { label: "Home", to: "/" },
  { label: "Writing", to: "/blog/", partiallyActive: true },
  { label: "Résumé", to: "/resume/", partiallyActive: true },
]
