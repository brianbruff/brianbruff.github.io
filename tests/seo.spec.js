import { test, expect } from "@playwright/test"

const PAGES = [
  "/",
  "/blog/",
  "/resume/",
  "/blog/2009-11-01-windows-workflow-4-0/",
]

for (const path of PAGES) {
  test(`${path} declares its language and canonical address`, async ({
    page,
  }) => {
    const url = `https://briankeating.net${path}`
    // A query string must not leak into the canonical address.
    await page.goto(`${path}?utm_source=test`)

    await expect(page.locator("html")).toHaveAttribute("lang", "en-IE")
    await expect(
      page.locator('meta[http-equiv="content-language"]')
    ).toHaveAttribute("content", "en-IE")
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      url
    )
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      url
    )
  })
}

test("the 404 page claims no canonical address", async ({ page }) => {
  await page.goto("/404/")
  await expect(page).toHaveTitle(/Page not found/)
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
})
