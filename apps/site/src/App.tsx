import "./route-loading.css";
import { lazy, Suspense } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { PreviewBanner } from "./components/PreviewBanner";
import { RouteErrorBoundary } from "./components/RouteErrorBoundary";
import { RouteMeta } from "./components/RouteMeta";
import { ThemeProvider } from "./context/ThemeContext";
import { Home } from "./pages/Home";
const Adoption = lazy(() => import("./pages/Adoption").then(module => ({ default: module.Adoption })));
const Contribute = lazy(() => import("./pages/Contribute").then(module => ({ default: module.Contribute })));
const Docs = lazy(() => import("./pages/Docs").then(module => ({ default: module.Docs })));
const DocsArticle = lazy(() => import("./pages/DocsArticle").then(module => ({ default: module.DocsArticle })));
const Features = lazy(() => import("./pages/Features").then(module => ({ default: module.Features })));
const InteractiveDemo = lazy(() => import("./pages/InteractiveDemo").then(module => ({ default: module.InteractiveDemo })));
const Launch = lazy(() => import("./pages/Launch").then(module => ({ default: module.Launch })));
const NotFound = lazy(() => import("./pages/NotFound").then(module => ({ default: module.NotFound })));
const Pricing = lazy(() => import("./pages/Pricing").then(module => ({ default: module.Pricing })));
const Quality = lazy(() => import("./pages/Quality").then(module => ({ default: module.Quality })));
const RecruiterBrief = lazy(() => import("./pages/RecruiterBrief").then(module => ({ default: module.RecruiterBrief })));
const Roadmap = lazy(() => import("./pages/Roadmap").then(module => ({ default: module.Roadmap })));
const Safety = lazy(() => import("./pages/Safety").then(module => ({ default: module.Safety })));
const Share = lazy(() => import("./pages/Share").then(module => ({ default: module.Share })));
const Showcase = lazy(() => import("./pages/Showcase").then(module => ({ default: module.Showcase })));
const Try = lazy(() => import("./pages/Try").then(module => ({ default: module.Try })));
const Contact = lazy(() => import("./pages/Contact").then(module => ({ default: module.Contact })));
const Privacy = lazy(() => import("./pages/Privacy").then(module => ({ default: module.Privacy })));
const Terms = lazy(() => import("./pages/Terms").then(module => ({ default: module.Terms })));
const Waitlist = lazy(() => import("./pages/Waitlist").then(module => ({ default: module.Waitlist })));
const AcceptableUse = lazy(() => import("./pages/legal/AcceptableUse").then(module => ({ default: module.AcceptableUse })));
const AIDisclosure = lazy(() => import("./pages/legal/AIDisclosure").then(module => ({ default: module.AIDisclosure })));
const GitHubDataUsage = lazy(() => import("./pages/legal/GitHubDataUsage").then(module => ({ default: module.GitHubDataUsage })));

function App() {
	return (
		<ThemeProvider>
			<HashRouter>
				<RouteMeta />
				<div className="site-shell">
					<a className="skip-link" href="#main-content" onClick={(event) => { event.preventDefault(); document.getElementById("main-content")?.focus(); }}>Skip to main content</a>
					<Navbar />
					<PreviewBanner />
					<main className="site-main" id="main-content" tabIndex={-1}>
						<RouteErrorBoundary>
						<Suspense fallback={<div className="route-loading" role="status" aria-live="polite">Loading page…</div>}>
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/features" element={<Features />} />
							<Route path="/showcase" element={<Showcase />} />
							<Route path="/demo" element={<InteractiveDemo />} />
							<Route path="/launch" element={<Launch />} />
							<Route path="/try" element={<Try />} />
							<Route path="/recruiter" element={<RecruiterBrief />} />
							<Route path="/share" element={<Share />} />
							<Route path="/adoption" element={<Adoption />} />
							<Route path="/quality" element={<Quality />} />
							<Route path="/contribute" element={<Contribute />} />
							<Route path="/pricing" element={<Pricing />} />
							<Route path="/docs" element={<Docs />} />
							<Route path="/docs/:slug" element={<DocsArticle />} />
							<Route path="/safety" element={<Safety />} />
							<Route path="/roadmap" element={<Roadmap />} />
							<Route path="/waitlist" element={<Waitlist />} />
							<Route path="/contact" element={<Contact />} />
							<Route path="/privacy" element={<Privacy />} />
							<Route path="/terms" element={<Terms />} />
							<Route path="/acceptable-use" element={<AcceptableUse />} />
							<Route path="/ai-disclosure" element={<AIDisclosure />} />
							<Route path="/github-data-usage" element={<GitHubDataUsage />} />
							<Route path="*" element={<NotFound />} />
						</Routes>
						</Suspense>
						</RouteErrorBoundary>
					</main>
					<Footer />
				</div>
			</HashRouter>
		</ThemeProvider>
	);
}

export default App;
