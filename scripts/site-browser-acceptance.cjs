/* Optional local-only acceptance. Install Playwright locally (without changing
 * the lockfile) or set PLAYWRIGHT_MODULE to an existing installation.
 * The URL must be a loopback-only server containing the built site. */
const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const routes = ["/", "/features", "/showcase", "/demo", "/launch", "/try",
  "/recruiter", "/share", "/adoption", "/quality", "/contribute", "/pricing",
  "/docs", "/safety", "/roadmap", "/waitlist", "/contact", "/privacy", "/terms",
  "/acceptable-use", "/ai-disclosure", "/github-data-usage", "/does-not-exist"];

const base = new URL(process.env.SITE_ACCEPTANCE_URL || "http://127.0.0.1:4174/contributor-ops/");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname), "Local-only acceptance requires loopback");
async function run() {
  const options = process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: ["--no-sandbox", "--disable-dev-shm-usage"] } : {};
  const browser = await chromium.launch(options);
  const failures = [];
  let checks = 0;
  try {
    for (const viewport of [{width:1366,height:768},{width:390,height:844},{width:320,height:640}]) {
      const page = await browser.newPage({viewport, reducedMotion:"reduce", colorScheme:"dark"});
      // The preview acceptance must never call external services.
      await page.route("**/*", route => new URL(route.request().url()).origin === base.origin ? route.continue() : route.abort());
      let currentRoute = "/";
      page.on("pageerror", error => failures.push([viewport.width,currentRoute,error.message]));
      for (const route of routes) {
        currentRoute = route;
        try {
          await page.goto(new URL("#"+route, base).href);
          await page.reload();
          const heading = page.locator("main h1, main h2").first();
          await heading.waitFor({timeout:8000});
          await page.locator(".route-loading").waitFor({state:"hidden"});
          assert.ok((await heading.textContent()).trim(), "missing heading");
          assert.equal(await page.locator("main").count(), 1);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true,"horizontal overflow");
          checks++;
        } catch (error) {
          failures.push([viewport.width,route,error.message.split("\n")[0]]);
        }
      }
      currentRoute = "/demo";
      await page.goto(new URL("#/demo", base).href);
      await page.reload();
      for (const label of ["Prepare","Validate","Authorize","Prove"]) {
        await page.getByRole("button", {name:"Next: "+label}).click();
      }
      await page.getByRole("link", {name:"Open launch hub"}).waitFor();
      checks++;
      await page.getByRole("button",{name:"Restart"}).click();
      await page.getByRole("button",{name:"Next: Prepare"}).waitFor();
      checks++;
      await page.close();
    }
  } finally {
    await browser.close();
    console.log(JSON.stringify({checks,failures},null,2));
  }
  assert.equal(failures.length, 0, "Browser acceptance failures");
}
run().catch(error => { console.error(error); process.exitCode=1; });
