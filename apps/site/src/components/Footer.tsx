import { ArrowRight, ArrowUpRight, GitBranch, ShieldCheck, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "./BrandLogo";

const REPO = "https://github.com/ops-universe-hq/contributor-ops";
const MERGED_PR = "https://github.com/floating-ui/floating-ui/pull/3494";
const groups = [
  { title: "Explore", links: [
    { label: "Interactive demo", to: "/demo" }, { label: "Local quickstart", to: "/try" },
    { label: "Features", to: "/features" }, { label: "Engineering showcase", to: "/showcase" },
    { label: "Roadmap", to: "/roadmap" }, { label: "Release scope", to: "/launch" },
  ] },
  { title: "Developers", links: [
    { label: "Documentation", to: "/docs" }, { label: "Architecture", to: "/docs/architecture" },
    { label: "Quality gates", to: "/quality" }, { label: "Contribute", to: "/contribute" },
    { label: "Open issues", href: REPO + "/issues" }, { label: "Security policy", href: REPO + "/blob/main/SECURITY.md" },
  ] },
  { title: "Trust & policy", links: [
    { label: "Safety model", to: "/safety" }, { label: "AI disclosure", to: "/ai-disclosure" },
    { label: "GitHub data", to: "/github-data-usage" }, { label: "Privacy", to: "/privacy" },
    { label: "Terms of service", to: "/terms" }, { label: "Acceptable use", to: "/acceptable-use" },
  ] },
];

export function Footer() {
  return (
    <footer className="footer-v3">
      <div className="footer-v3-inner">
        <section className="footer-v3-callout" aria-labelledby="footer-heading">
          <div><h2 id="footer-heading">Ready to make your <em>next contribution?</em></h2><p>Explore the real workflow, run the project locally, or help improve the codebase.</p></div>
          <div className="footer-v3-actions">
            <Link to="/try" className="footer-v3-cta"><Terminal size={17} /> Quickstart <ArrowRight size={17} /></Link>
            <a href={REPO} className="dev-secondary" target="_blank" rel="noopener noreferrer"><GitBranch size={17} /> GitHub <ArrowUpRight size={15} /></a>
          </div>
        </section>
        <div className="footer-v3-directory">
          <div className="footer-v3-brand">
            <Link to="/" aria-label="ContributorOps homepage"><BrandLogo /></Link>
            <p>Open-source tooling for scoped, reviewed and reproducible contributions. Explicit authorization, engineering evidence and secure defaults.</p>
            <span className="footer-v3-status"><i aria-hidden="true" /> Developer preview</span>
          </div>
          {groups.map(group => <nav className="footer-v3-nav" aria-label={group.title} key={group.title}><h3>{group.title}</h3><ul>{group.links.map(link => <li key={link.label}>{"href" in link ? <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={12} aria-hidden="true" /></a> : <Link to={link.to!}>{link.label}</Link>}</li>)}</ul></nav>)}
        </div>
        <div className="footer-v3-bottom"><p>© {new Date().getFullYear()} ContributorOps contributors. Open source.</p><div><Link to="/adoption">Growth signals</Link><a href={MERGED_PR} target="_blank" rel="noopener noreferrer">Verified upstream PR</a><a href="https://github.com/ops-universe-hq" target="_blank" rel="noopener noreferrer">Ops Universe HQ <ArrowUpRight size={12} /></a><Link to="/safety"><ShieldCheck size={12} /> Trust model</Link></div></div>
      </div>
    </footer>
  );
}
