import * as React from "react"
import { Link } from "gatsby"
import { siteNav } from "../site/links"

/**
 * The top bar. One bar, identical on every page: same three links, same
 * places, same solid ground. The homepage's chapters live on the signal rail.
 */
const SiteHeader = () => (
  <header className="header">
    <Link className="header__mark" to="/" aria-label="Brian Keating, home">
      BK
    </Link>

    <nav className="header__nav" aria-label="Sections">
      <ul className="header__list">
        {siteNav.map(item => (
          <li key={item.label}>
            <Link
              className="header__link"
              to={item.to}
              activeClassName="is-current"
              partiallyActive={item.partiallyActive}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>

    {/* The contact section lives on the homepage, so the link names the page
          as well as the fragment and works from anywhere. */}
    <a className="header__cta" href="/#contact">
      Start a conversation&nbsp;↗
    </a>
  </header>
)

export default SiteHeader
