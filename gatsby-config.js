/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `Brian Keating`,
    description: `Brian Keating designs multi-agent, multi-modal AI systems for complex, high-consequence work. Independent consultant, Ireland.`,
    author: `@briankeating`,
    siteUrl: `https://briankeating.net/`,
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `posts`,
        path: `${__dirname}/src/posts`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-prismjs`,
            options: {
              classPrefix: "language-",
              inlineCodeMarker: null,
              showLineNumbers: true,
              noInlineHighlight: false,
            },
          },
          `gatsby-remark-copy-linked-files`,
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-mdx`,
      options: {
        extensions: [`.mdx`, `.md`],
      },
    },
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                siteUrl
              }
            }
            allSitePage {
              nodes {
                path
              }
            }
            allMarkdownRemark {
              nodes {
                fields {
                  slug
                }
                frontmatter {
                  date
                }
              }
            }
          }
        `,
        resolvePages: ({ allSitePage, allMarkdownRemark }) => {
          const postDates = new Map(
            allMarkdownRemark.nodes.map((post) => [
              post.fields.slug,
              post.frontmatter.date,
            ])
          );
          return allSitePage.nodes.map(({ path }) => ({
            path,
            date: postDates.get(path),
          }));
        },
        // Only posts have a trustworthy date. Falling back to build time would
        // mark every page as changed on each deploy.
        serialize: ({ path, date }) => ({
          url: path,
          ...(date && { lastmod: date }),
        }),
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Brian Keating — AI Systems Architect`,
        short_name: `Brian Keating`,
        start_url: `/`,
        background_color: `#0a0705`,
        theme_color: `#0a0705`,
        display: `minimal-ui`,
        icon: `src/images/site-icon.png`,
      },
    },
  ],
}
