import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "./BrandLogo";

const GITHUB_REPO = "https://github.com/ops-universe-hq/contributor-ops";
const MERGED_PR = "https://github.com/floating-ui/floating-ui/pull/3494";

const productLinks = [
  { label: "Interactive demo", to: "/demo" },
  { label: "Local quickstart", to: "/try" },
  { label: "Features", to: "/features" },
  { label: "Showcase", to: "/showcase" },
  { label: "Growth", to: "/adoption" },
  { label: "Roadmap", to: "/roadmap" },
  { label: "Release scope", to: "/launch" },
];

const engineeringLinks = [
  { label: "Documentation", to: "/docs" },
  { label: "Architecture", to: "/docs/architecture" },
  { label: "Safety model", to: "/safety" },
  { label: "Quality gates", to: "/quality" },
  { label: "Contribute", to: "/contribute" },
];

const legalLinks = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms of service", to: "/terms" },
  { label: "Acceptable use", to: "/acceptable-use" },
  { label: "AI disclosure", to: "/ai-disclosure" },
  { label: "GitHub data", to: "/github-data-usage" },
];

function FooterNav({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <nav className="footer-v2-nav" aria-label={title}>
      <h3>{title}</h3>
      <ul>
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer footer-v2">
      <div className="footer-inner footer-v2-inner">
        <div className="footer-v2-directory">
          <div className="footer-v2-identity">
            <Link to="/" className="footer-v2-brand-link" aria-label="ContributorOps homepage">
              <BrandLogo />
            </Link>
            <p>
              Open-source engineering.
              <br />
              Reviewable changes, verifiable evidence.
            </p>
            <a className="footer-v2-identity-link" href={MERGED_PR} target="_blank" rel="noopener noreferrer">
              Verified upstream PR <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-v2-directory-links">
            <FooterNav title="Product" links={productLinks} />
            <FooterNav title="Engineering" links={engineeringLinks} />
            <FooterNav title="Legal" links={legalLinks} />
          </div>
        </div>

        <div className="footer-v2-bottom">
          <p>© {new Date().getFullYear()} ContributorOps. Open source, built for contributors.</p>
          <div>
            <Link to="/ai-disclosure">AI transparency</Link>
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
