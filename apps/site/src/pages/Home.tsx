import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Code2, FileCode2, GitBranch, GitMerge, Search, ShieldCheck, Terminal } from "lucide-react";
import { Hero } from "../components/Hero";
import { Section } from "../components/Section";

const MODULES = [
  { icon: Search, title: "Discover", detail: "Score issues using role relevance and repository signals. Start with a clear problem, not a contribution quota.", to: "/features" },
  { icon: FileCode2, title: "Prepare", detail: "Draft a scoped plan, identify files and tests, and prepare maintainer-ready questions and PR language.", to: "/demo" },
  { icon: CheckCircle2, title: "Validate", detail: "Check scope, repository policy, duplicate risk, and test evidence before creating an external change.", to: "/quality" },
  { icon: ShieldCheck, title: "Authorize", detail: "Review the exact requested action. Model output alone can never authorize a GitHub write.", to: "/safety" },
  { icon: GitMerge, title: "Prove", detail: "Link the upstream outcome and document the engineering decisions, tests, and contribution evidence.", to: "/showcase" },
];
const TOOLCHAIN = ["React", "TypeScript", "Vite", "Express", "Node.js 22+", "GitHub Actions", "Octokit", "Open source"];

export function Home() {
  return (
    <div className="page dev-home">
      <Hero />
      <section className="dev-toolchain" aria-label="Technology stack">{TOOLCHAIN.map(tool => <span key={tool}>{tool}</span>)}</section>
      <Section id="how-it-works" eyebrow="Contribution workflow" title={<>From a GitHub issue to <em>reviewable code.</em></>} description="Five deliberate steps. Explore the workflow in the browser or run the complete local workspace.">
        <div className="dev-module-grid">{MODULES.map(({ icon: Icon, title, detail, to }) =>
          <Link key={title} to={to} className="dev-module"><div className="dev-module-top"><Icon size={23} aria-hidden="true" /></div><h3>{title}</h3><p>{detail}</p><ArrowUpRight className="dev-card-arrow" size={18} aria-hidden="true" /></Link>
        )}</div>
      </Section>
      <Section id="public-launch" eyebrow="Developer quickstart" title={<>Choose your <em>entry point.</em></>} description="No hosted account or GitHub token is required to evaluate the demo.">
        <div className="dev-entry-grid">
          <Link to="/demo" className="dev-entry"><div><Terminal size={23} aria-hidden="true" /><h3>Interactive walkthrough</h3><p>Exercise the contribution lifecycle with clearly marked fictional scenarios.</p></div><span>Launch demo <ArrowRight size={17} aria-hidden="true" /></span></Link>
          <Link to="/try" className="dev-entry"><div><Code2 size={23} aria-hidden="true" /><h3>Local workspace</h3><p>Clone, install, and run the React product UI and Express API in demo-safe mode.</p></div><span>Setup guide <ArrowRight size={17} aria-hidden="true" /></span></Link>
          <Link to="/docs" className="dev-entry"><div><BookOpen size={23} aria-hidden="true" /><h3>Engineering docs</h3><p>Read architecture, environment setup, permissions, and deployment guidance.</p></div><span>Read documentation <ArrowRight size={17} aria-hidden="true" /></span></Link>
        </div>
      </Section>
      <Section id="safety" eyebrow="Trust boundaries" title={<>Models suggest. <em>People authorize.</em></>} description="ContributorOps separates reasoning from execution. It does not automate mass comments or PRs, and does not treat a generated plan as authority.">
        <div className="dev-trust-grid">
          <article><Search size={22} aria-hidden="true" /><h3>Research mode</h3><p>Read repository signals and prepare contribution plans without maintainer-facing writes.</p><span className="dev-state">Read only</span></article>
          <article><ShieldCheck size={22} aria-hidden="true" /><h3>Interactive approval</h3><p>Inspect the exact comment, branch or draft PR payload before granting action-scoped approval.</p><span className="dev-state">Explicit approval</span></article>
          <article><GitBranch size={22} aria-hidden="true" /><h3>Standing exact-patch queue</h3><p>Separately authorized, pre-authored bounded patches only; policy checks and scope drift fail closed. Not enabled by this website.</p><span className="dev-state">Operator gated</span></article>
        </div>
        <div className="dev-actions"><Link to="/safety" className="dev-secondary">Read the safety model <ArrowRight size={17} aria-hidden="true" /></Link><Link to="/quality" className="dev-secondary">Inspect quality gates <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </Section>
      <Section id="verified-result" eyebrow="Upstream evidence" title={<>A real issue. A small fix. <em>A merged PR.</em></>} description="One publicly verifiable example—not a claimed success rate.">
        <div className="dev-proof">
          <div className="dev-proof-copy"><span className="dev-state"><GitMerge size={16} aria-hidden="true" /> Merged upstream</span><h3>floating-ui / floating-ui · #3494</h3><p>Prevent unintended animation during iOS overlay scroll restoration. The upstream PR discloses ContributorOps-assisted preparation and includes a patch changeset.</p><div className="dev-actions"><a className="dev-primary" href="https://github.com/floating-ui/floating-ui/pull/3494" target="_blank" rel="noopener noreferrer">Inspect actual PR <ArrowUpRight size={16} aria-hidden="true" /></a><a className="dev-secondary" href="https://github.com/ops-universe-hq/contributor-ops/blob/main/docs/case-study-floating-ui-3494.md" target="_blank" rel="noopener noreferrer">Case study <ArrowUpRight size={16} aria-hidden="true" /></a></div></div>
          <div className="dev-diff" aria-label="Actual scroll restoration patch"><div className="dev-terminal-bar"><span>Scroll restoration</span><span>React · changeset</span></div><code className="dev-diff-remove">− window.scrollTo(scrollX, scrollY);</code><code className="dev-diff-add">+ {"window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });"}</code><p>See the upstream review and source diff for the complete context.</p></div>
        </div>
      </Section>
      <Section id="cta" eyebrow="Built in the open" title={<>Help improve the <em>contribution workflow.</em></>} description="Report reproducible issues, propose a focused improvement, or review a documented engineering boundary. Hosted production accounts and billing remain future work.">
        <div className="dev-actions"><Link to="/contribute" className="dev-primary">Find a contribution <ArrowRight size={17} aria-hidden="true" /></Link><a className="dev-secondary" href="https://github.com/ops-universe-hq/contributor-ops" target="_blank" rel="noopener noreferrer">View source <ArrowUpRight size={17} aria-hidden="true" /></a><Link to="/showcase" className="dev-secondary">Explore architecture</Link></div>
      </Section>
    </div>
  );
}
