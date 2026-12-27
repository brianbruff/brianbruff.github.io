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

const structuredData = async page =>
  JSON.parse(
    await page.locator('script[type="application/ld+json"]').textContent()
  )

test("the homepage says who the site belongs to", async ({ page }) => {
  await page.goto("/")
  const { "@graph": graph } = await structuredData(page)
  expect(graph.map(node => node["@type"])).toEqual(["Person", "WebSite"])
})

test("a post's structured data matches what the page shows", async ({
  page,
}) => {
  await page.goto("/blog/2009-11-01-windows-workflow-4-0/")
  const post = await structuredData(page)
  expect(post["@type"]).toBe("BlogPosting")
  expect(post.headline).toBe(await page.locator("h1").textContent())
  expect(post.datePublished).toBe("2009-11-01")
  expect(post.author.name).toBe("Brian Keating")
})

/* One post that used to carry extra h1s, and one that is mostly screenshots. */
for (const slug of [
  "2011-09-19-silverlight-fluid-motion",
  "2016-03-20-cloud-costs-shut-those-vm-s-down",
]) {
  test(`${slug} has one main heading and no undescribed image`, async ({
    page,
  }) => {
    await page.goto(`/blog/${slug}/`)
    await expect(page.locator("h1")).toHaveCount(1)
    expect(await page.locator("article img").count()).toBeGreaterThan(0)
    await expect(
      page.locator('article img:not([alt]), article img[alt=""]')
    ).toHaveCount(0)
  })
}

/* Bing counts an empty alt as a missing one, decorative or not. */
for (const path of ["/", "/blog/", "/resume/"]) {
  test(`${path} describes every image`, async ({ page }) => {
    await page.goto(path)
    expect(await page.locator("img").count()).toBeGreaterThan(0)
    await expect(page.locator('img:not([alt]), img[alt=""]')).toHaveCount(0)
  })
}
