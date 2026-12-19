import { Link } from "react-router-dom";
import { DocsLayout } from "../components/DocsLayout";
import { docs } from "../data/docs";

const CATEGORY_COLORS: Record<string, string> = {
	Product: "docs-cat-product",
	Architecture: "docs-cat-devsetup",
	"Developer Setup": "docs-cat-devsetup",
	"Trust & Safety": "docs-cat-safety",
	Business: "docs-cat-business",
};

export function Docs() {
	return (
		<DocsLayout>
			<div className="docs-article">
				<div className="docs-breadcrumb">
					<span>Documentation</span>
				</div>

				<div className="docs-page-header">
					<h1>Documentation</h1>
					<p className="docs-page-intro">
						Start with the local development environment, explore the React UI and Express API, then inspect GitHub integration, authorization boundaries, deployment and testing.
					</p>
				</div>

				<div className="docs-home-grid">
					{docs.map((doc) => (
						<Link key={doc.slug} to={`/docs/${doc.slug}`} className="docs-home-card">
							<span className={`docs-home-card-cat ${CATEGORY_COLORS[doc.category] ?? ""}`}>
								{doc.category}
							</span>
							<h3>{doc.title}</h3>
							<p>{doc.summary}</p>
							<span className="docs-home-card-arrow" aria-hidden="true">→</span>
						</Link>
					))}
				</div>

				<div className="docs-home-quickstart">
					<h2>Quick start</h2>
					<p>
						New here? Use <Link to="/docs/local-development">Local Development</Link> to run the project, read the{" "}
						<Link to="/docs/architecture">Architecture</Link> to understand the system, then examine the{" "}
						<Link to="/safety">authorization model</Link> before connecting live GitHub credentials.
					</p>
				</div>
			</div>
		</DocsLayout>
	);
}
