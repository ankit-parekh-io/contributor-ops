import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Clipboard, GitBranch, ShieldCheck, Terminal } from "lucide-react";
import { trackEvent } from "../lib/analytics";

const COMMANDS = [
  "git clone https://github.com/ops-universe-hq/contributor-ops.git",
  "cd contributor-ops",
  "npm ci",
  "npm run dev",
];

export function Hero() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(COMMANDS.join("\n"));
      setStatus("Copied");
      trackEvent("Hero CTA", { action: "copy_quickstart" });
    } catch {
      setStatus("Select and copy the commands.");
    }
  }
  return (
    <section className="dev-hero" aria-labelledby="dev-hero-title">
      <div className="dev-hero-grid" aria-hidden="true" />
      <div className="dev-hero-copy">
        <Link className="dev-preview-pill" to="/launch"><span>Developer preview</span> Explore release scope <ArrowUpRight size={13} aria-hidden="true" /></Link>
        <h1 id="dev-hero-title">Contribute with intent.<br /><em>Ship with evidence.</em></h1>
        <p className="dev-lead">Find relevant open-source issues, scope a change, validate your patch, and keep a traceable record of the work you ship. You stay in control of every external write.</p>
        <div className="dev-actions">
          <Link to="/demo" className="dev-primary" onClick={() => trackEvent("Hero CTA", { action: "browser_demo" })}>Try interactive demo <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link to="/try" className="dev-secondary"><Terminal size={18} aria-hidden="true" /> Run locally</Link>
        </div>
        <div className="dev-trust"><span><ShieldCheck size={16} aria-hidden="true" /> Explicit approval</span><span><Check size={16} aria-hidden="true" /> No token for demo</span><span><GitBranch size={16} aria-hidden="true" /> Open source</span></div>
      </div>
      <div className="dev-hero-visual">
        <div className="dev-orbit" aria-hidden="true"><i /><i /><i /></div>
        <div className="dev-terminal">
          <div className="dev-terminal-bar"><div className="dev-terminal-dots" aria-hidden="true"><i /><i /><i /></div><span>contributor-ops / zsh</span><button type="button" className="dev-copy" onClick={copy} aria-label="Copy local quickstart commands">{status === "Copied" ? <Check size={16} aria-hidden="true" /> : <Clipboard size={16} aria-hidden="true" />}<span>{status === "Copied" ? "Copied" : "Copy"}</span></button></div>
          <div className="dev-terminal-code"><p className="dev-terminal-comment"># Node.js 22+ · npm 10+ · Git</p>{COMMANDS.map((command) => <div key={command}><span aria-hidden="true">$ </span><code>{command}</code></div>)}</div>
          <div className="dev-terminal-foot"><span><i aria-hidden="true" /> Local demo mode</span><span>No hosted account required</span></div>
        </div>
        <span className="dev-float dev-float-a"><SearchMark /> discover <small>issue signals</small></span>
        <span className="dev-float dev-float-b"><ShieldCheck size={18} aria-hidden="true" /> authorize <small>human review</small></span>
        <span className="dev-float dev-float-c"><GitBranch size={18} aria-hidden="true" /> prove <small>reviewable changes</small></span>
        <p className="dev-copy-status" role="status">{status}</p>
      </div>
    </section>
  );
}
function SearchMark() { return <Terminal size={18} aria-hidden="true" />; }
