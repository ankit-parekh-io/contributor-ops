import { Router } from "express";
import { buildEntitlements, getBillingState, getUsageSnapshot } from "../billing.js";
import { config } from "../config.js";
import { getSupabaseAdmin } from "../db/client.js";
import { readControlMode } from "../storage.js";

const router = Router();

/**
 * Report the configured Supabase project reference, derived only from the
 * canonical host. This public project identifier is not a secret or API key.
 * A custom/noncanonical endpoint remains unverified (null) so staging tests
 * fail closed rather than trusting a user-provided project label.
 */
export function configuredSupabaseProjectRef(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port ||
        url.pathname !== "/" || url.search || url.hash) return null;
    return /^([a-z0-9]{20})\.supabase\.co$/i.exec(url.hostname)?.[1].toLowerCase() ?? null;
  } catch {
    return null;
  }
}

router.get("/health", async (_req, res, next) => {
  try {
    if (config.storageMode === "supabase") {
      // Public readiness must never return tenant billing, controls or usage.
      res.json({ ok: true, mode: "hosted", createDailyIssue: false, autoContributeEnabled: false });
      return;
    }
    const [controlMode, billing, usage] = await Promise.all([
      readControlMode(),
      getBillingState(),
      getUsageSnapshot(),
    ]);
    res.json({
      ok: true,
      mode: config.githubToken ? "github" : "demo",
      createDailyIssue: config.createDailyIssue,
      autoContributeEnabled: config.autoContributeEnabled,
      controlMode,
      billing,
      usage,
      entitlements: buildEntitlements(billing),
    });
  } catch (error) {
    next(error);
  }
});

// Keep readiness separate from liveness. A failed dependency must not appear
// healthy to a deployment controller, and no tenant data or provider error is returned.
let readinessCache: { ready: boolean; checkedAt: number } | undefined;
let inFlight: Promise<boolean> | undefined;

async function checkDatabaseReady(): Promise<boolean> {
  if (readinessCache && Date.now() - readinessCache.checkedAt < 5000) {
    return readinessCache.ready;
  }
  if (!inFlight) {
    inFlight = (async () => {
      let ready = false;
      try {
        const { error } = await getSupabaseAdmin().from("users")
          .select("id").limit(1).abortSignal(AbortSignal.timeout(3000));
        ready = !error;
      } catch {
        // Fail closed; provider details are deliberately omitted.
      }
      readinessCache = { ready, checkedAt: Date.now() };
      return ready;
    })().finally(() => { inFlight = undefined; });
  }
  return inFlight;
}

router.get("/ready", async (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const ready = config.storageMode === "demo" || await checkDatabaseReady();
  res.status(ready ? 200 : 503).json({ ready });
});

router.get("/meta", (_req, res) => {
  const hosted = config.storageMode === "supabase";
  const rawCommit = process.env.CONTRIBUTOROPS_BUILD_SHA || "";
  const releaseCommit = /^[a-f0-9]{40}$/i.test(rawCommit) ? rawCommit.toLowerCase() : null;
  res.setHeader("Cache-Control", "no-store");
  res.json({
    appName: "ContributorOps",
    version: "0.1.0",
    repo: "https://github.com/ops-universe-hq/contributor-ops",
    mode: hosted ? "hosted" : config.githubToken ? "github" : "demo",
    releaseCommit,
    supabaseProjectRef: hosted ? configuredSupabaseProjectRef(config.supabaseUrl) : null,
    hostedWritesEnabled: false,
    publicAppUrl: "https://ops-universe-hq.github.io/contributor-ops/",
    enabledFeatures: [
      "issue-discovery",
      "daily-plan",
      "portfolio-tracker",
      "pr-quality-checker",
      "resume-export",
      "linkedin-generator",
      "interview-star-generator",
      "public-portfolio",
      "team-radar",
    ],
  });
});

router.get("/launch-offer", (_req, res) => {
  res.json({
    name: "Founder Lifetime",
    price: 99,
    currency: "USD",
    billing: "one-time",
    status: "waitlist",
    tagline: "Lifetime access for early supporters",
    benefits: [
      "Everything in Career plan",
      "Lifetime access — no recurring charges",
      "Priority feature requests",
      "Founder Discord channel access",
      "Direct input on product roadmap",
      "Grandfathered pricing forever",
    ],
    note: "Payments are not live yet. Join the waitlist to be notified at launch.",
  });
});

export default router;
