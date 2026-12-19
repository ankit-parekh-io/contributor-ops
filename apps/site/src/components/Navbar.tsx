import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, BookOpen, Command, GitBranch, Menu, Moon, Palette as PaletteIcon, Search, Sun, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { BrandLogo } from "./BrandLogo";
import { ROUTE_META } from "./RouteMeta";
import { docs } from "../data/docs";

const REPO = "https://github.com/ops-universe-hq/contributor-ops";
const PRIMARY = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/demo", label: "Demo" },
  { to: "/try", label: "Quickstart" },
  { to: "/docs", label: "Docs" },
  { to: "/safety", label: "Safety" },
  { to: "/contribute", label: "Contribute" },
];
const SEARCH_ENTRIES = [
  ...Object.entries(ROUTE_META).map(([to, meta]) => ({ to, ...meta, keywords: PRIMARY.find(item => item.to === to)?.label ?? "" })),
  ...docs.map(doc => ({ to: `/docs/${doc.slug}`, title: doc.title, description: doc.summary, keywords: doc.category })),
];

export function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { theme, choice, setChoice, palette, setPalette } = useTheme();
  const dialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  function openSearch() {
    const el = dialog.current;
    if (!el || el.open) return;
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setMenuOpen(false);
    el.showModal();
    searchInput.current?.focus();
  }

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else openSearch();
      }
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    if (dialog.current?.open) dialog.current.close();
  }, [location.pathname]);

  const term = query.trim().toLowerCase();
  const results = SEARCH_ENTRIES.filter(({ title, description, to, keywords }) =>
    !term || `${title} ${description} ${to} ${keywords}`.toLowerCase().includes(term)
  );

  return (
    <header className="universe-header">
      <div className="universe-nav">
        <Link to="/" className="universe-brand" aria-label="ContributorOps home"><BrandLogo /></Link>
        <nav id="site-navigation" className={`universe-links${menuOpen ? " is-open" : ""}`} aria-label="Primary navigation">
          {PRIMARY.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setMenuOpen(false)} className={({ isActive }) => `universe-nav-link${isActive ? " is-active" : ""}`}>{label}</NavLink>
          ))}
          <NavLink to="/showcase" className="universe-more-link" onClick={() => setMenuOpen(false)}>Engineering showcase</NavLink>
          <NavLink to="/quality" className="universe-more-link" onClick={() => setMenuOpen(false)}>Quality gates</NavLink>
        </nav>
        <div className="universe-controls">
          <button type="button" className="universe-search-button" onClick={openSearch} aria-label="Search site (Control or Command K)">
            <Search size={16} aria-hidden="true" /><span>Search</span><kbd><Command size={11} aria-hidden="true" />K</kbd>
          </button>
          <label className="universe-palette" title="Color palette">
            <PaletteIcon size={17} aria-hidden="true" /><span>{palette[0].toUpperCase() + palette.slice(1)}</span>
            <select aria-label="Color palette" value={palette} onChange={event => {
              const value = event.target.value;
              if (value === "aurora" || value === "graphite" || value === "forest") setPalette(value);
            }}><option value="aurora">Aurora</option><option value="graphite">Graphite</option><option value="forest">Forest</option></select>
          </label>
          <label className="universe-theme" title="Theme preference">
            {theme === "dark" ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
            <select aria-label="Theme preference" value={choice} onChange={event => {
              const value = event.target.value;
              if (value === "light" || value === "dark" || value === "system") setChoice(value);
            }}>
              <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
            </select>
          </label>
          <a className="universe-github" aria-label="ContributorOps on GitHub" href={REPO} target="_blank" rel="noopener noreferrer"><GitBranch size={17} aria-hidden="true" /><span>GitHub</span><ArrowUpRight size={15} aria-hidden="true" /></a>
          <button type="button" className="universe-menu" ref={menuButton} aria-label="Toggle navigation" aria-controls="site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <dialog ref={dialog} className="universe-search-dialog" aria-labelledby="universe-search-heading" onClose={() => trigger.current?.focus()} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="universe-search-inner">
          <div className="universe-search-top"><h2 id="universe-search-heading">Search ContributorOps</h2><button type="button" className="universe-icon-button" onClick={() => dialog.current?.close()} aria-label="Close search"><X size={20} aria-hidden="true" /></button></div>
          <label className="universe-search-input"><Search size={19} aria-hidden="true" /><input ref={searchInput} value={query} onChange={event => setQuery(event.target.value)} placeholder="Try quickstart, approvals, docs…" aria-label="Search pages" /></label>
          <p className="universe-search-count" aria-live="polite">{results.length} matching pages</p>
          <div className="universe-search-results">
            {results.map(({ to, title, description }) => <Link key={to} to={to} onClick={() => dialog.current?.close()}><BookOpen size={17} aria-hidden="true" /><span><strong>{title}</strong><small>{description}</small></span><ArrowUpRight size={15} aria-hidden="true" /></Link>)}
            {!results.length && <p>No matching pages. Try another term.</p>}
          </div>
        </div>
      </dialog>
    </header>
  );
}
