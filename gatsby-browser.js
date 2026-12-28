/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-browser/
 */

import "./src/styles/design-system.css"
import "./src/styles/site-chrome.css"
// The plugin stylesheet first, so our theme gets the last word on it.
import "prismjs/plugins/line-numbers/prism-line-numbers.css"
import "./src/styles/prism-theme.css"

/**
 * A new page opens at the top, at once. The stylesheet's smooth scrolling is
 * for jumps within a page; across pages it turned Gatsby's reset into a glide
 * that the homepage's scroll animations cancelled, leaving you halfway down.
 * The saved position only exists for a page reached with Back or Forward.
 */
export const shouldUpdateScroll = ({
  prevRouterProps,
  routerProps: { location },
  getSavedScrollPosition,
}) => {
  const samePage = prevRouterProps?.location.pathname === location.pathname
  if (!prevRouterProps || samePage || location.hash) return true

  const [, saved] = getSavedScrollPosition(location)
  window.scrollTo({ top: saved || 0, behavior: "instant" })
  return false
}
