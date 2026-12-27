import { links } from "./links"

const SITE = "https://briankeating.net"

/* One @id for Brian across the site, so search engines read the author of
   every post and the person on the homepage as the same entity. */
const person = {
  "@type": "Person",
  "@id": `${SITE}/#brian`,
  name: "Brian Keating",
  url: `${SITE}/`,
}

export const siteData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...person,
      jobTitle: "AI Systems Architect",
      sameAs: [links.github, links.linkedin].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "Brian Keating",
      url: `${SITE}/`,
      inLanguage: "en-IE",
      publisher: { "@id": person["@id"] },
    },
  ],
}

export const postData = ({
  title,
  description,
  published,
  category,
  tags,
  image,
  pathname,
}) => {
  const url = new URL(pathname, SITE).href
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    // A post that is only a video has no prose to summarise.
    ...(description && { description }),
    url,
    mainEntityOfPage: url,
    datePublished: published,
    inLanguage: "en-IE",
    author: person,
    ...(category && { articleSection: category }),
    ...(tags?.length > 0 && { keywords: tags }),
    ...(image && { image: new URL(image, SITE).href }),
  }
}
