import { Link } from "react-router-dom";
import { ArrowRight, GitMerge, Search, FileCode2, ShieldCheck, Briefcase, CheckCircle2 } from "lucide-react";
import { trackEvent } from "../lib/analytics";

const journey = [
  { icon: Search, label: "Discover", detail: "Find a worthwhile issue" },
  { icon: FileCode2, label: "Prepare", detail: "Plan a focused change" },
  { icon: ShieldCheck, label: "Validate & authorize", detail: "Check quality and permissions" },
  { icon: Briefcase, label: "Prove", detail: "Keep verifiable evidence" },
];

export function Hero() {
  return (
    <section className="brand-hero" aria-labelledby="brand-hero-title">
      <div className="brand-hero-copy">
        <span className="brand-eyebrow"><span aria-hidden="true" /> Open-source contribution intelligence</span>
        <h1 id="brand-hero-title">Build in the open.<br /><span>Prove what you ship.</span></h1>
        <p>Find meaningful GitHub issues, deliver reviewable changes and turn real contributions into career evidence.</p>
        <div className="brand-hero-actions">
          <Link to="/demo" className="button-primary" onClick={() => trackEvent("Hero CTA", { action: "browser_demo" })}>Explore the demo <ArrowRight size={18} aria-hidden="true" /></Link>
          <a className="button-secondary" href="https://github.com/ops-universe-hq/contributor-ops" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("Hero CTA", { action: "open_repository" })}><FileCode2 size={18} aria-hidden="true" /> View source</a>
        </div>
        <p className="brand-hero-note"><ShieldCheck size={16} aria-hidden="true" /> Open source · No signup for demo · Policy-gated actions</p>
      </div>
      <div className="brand-journey" aria-label="Illustrated contribution lifecycle">
        <div className="brand-journey-heading"><span>THE CONTRIBUTION JOURNEY</span><span>Illustrative workflow</span></div>
        <ol className="brand-journey-track">
          {journey.map(({ icon: Icon, label, detail }, i) => (
            <li key={label} style={{ animationDelay: `${120 + i * 100}ms` }}>
              <span className="brand-journey-icon"><Icon size={23} aria-hidden="true" /></span>
              <div><strong>{label}</strong><span>{detail}</span></div>
              {i < journey.length - 1 && <ArrowRight className="brand-journey-arrow" size={18} aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <a className="brand-journey-proof" href="https://github.com/floating-ui/floating-ui/pull/3494" target="_blank" rel="noopener noreferrer">
          <GitMerge size={21} aria-hidden="true" /><span><strong>Real upstream proof</strong><small>Floating UI · PR #3494</small></span><span className="brand-merged"><CheckCircle2 size={15} aria-hidden="true" /> Merged</span><ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
