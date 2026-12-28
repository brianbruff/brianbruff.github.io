import * as React from "react"

import SiteHeader from "./site-header"
import SiteFooter from "./site-footer"
import SignalRail from "./signal-rail"

/**
 * Site chrome. `variant="story"` is the homepage: the signal
 * rail, and no page container — the scroll story is full bleed and brings its
 * own layout. Everything else gets the standard page wrapper.
 */
const Layout = ({ children, variant = "site", rail = false }) => (
  <>
    <a className="skip-link" href="#main">
      Skip to content
    </a>

    <SiteHeader />
    {rail && <SignalRail />}

    <main id="main">{children}</main>

    <SiteFooter variant={variant} />

    {/* The vignette darkens the corners of the video; over a cream page it
        would only look like dirt. */}
    {variant === "story" && <div className="vignette" aria-hidden="true" />}
    <div className="grain" aria-hidden="true" />
  </>
)

export default Layout
