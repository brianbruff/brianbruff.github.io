/**
 * Tells Bing and the other IndexNow engines which posts a push changed.
 *
 *   node scripts/indexnow.js <commit before> <commit after> [--dry-run]
 *
 * The key is public by design: the engines fetch it from the site to check
 * that whoever sent the request controls the domain.
 */
const { execFileSync } = require("child_process")

const SITE = "https://briankeating.net"
const KEY = "2a64ebb87464b3cf3efb0154c5282841"
const KEY_LOCATION = `${SITE}/${KEY}.txt`

const [before, after] = process.argv.slice(2)
const dryRun = process.argv.includes("--dry-run")

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

/* Deleted posts are included: that is how the engines learn to drop them. */
function changedUrls() {
  const files = execFileSync(
    "git",
    [
      "diff",
      "--name-only",
      "--no-renames",
      "-z",
      before,
      after,
      "--",
      "src/posts",
    ],
    { encoding: "utf8" }
  )
    .split("\0")
    .filter(file => file.endsWith(".md"))

  const posts = files.map(file => {
    const slug = file.slice("src/posts/".length, -".md".length)
    return new URL(`/blog/${slug}/`, SITE).href
  })
  return posts.length > 0 ? [`${SITE}/blog/`, ...posts] : []
}

/* The first deploy has to reach the CDN before the key can be checked. */
async function keyIsLive() {
  for (let attempt = 0; attempt < 20; attempt++) {
    const response = await fetch(KEY_LOCATION).catch(() => null)
    if (response?.ok && (await response.text()).trim() === KEY) return true
    await wait(15000)
  }
  return false
}

async function main() {
  const urlList = changedUrls()
  console.log(`${urlList.length} URLs to submit`)
  if (urlList.length === 0) return
  if (dryRun) return console.log(urlList.join("\n"))

  if (!(await keyIsLive())) throw new Error(`${KEY_LOCATION} is not live`)

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  })
  console.log(`IndexNow answered ${response.status}`)
  if (!response.ok) throw new Error(await response.text())
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
