import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "dark" | "light";
export type ThemeChoice = Theme | "system";
export type Palette = "aurora" | "graphite" | "forest";
const PALETTE_KEY = "contributorops_palette";
const THEME_COLORS = { aurora: { dark: "#09081a", light: "#f4f2fd" }, graphite: { dark: "#0a0a0b", light: "#fafafa" }, forest: { dark: "#0b0e0a", light: "#f6f4e9" } };
const KEY = "contributorops_theme";
const QUERY = "(prefers-color-scheme: dark)";

interface ThemeContextValue {
  theme: Theme;
  palette: Palette;
  setPalette: (palette: Palette) => void;
  choice: ThemeChoice;
  setChoice: (choice: ThemeChoice) => void;
  toggleTheme: () => void;
}
const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark", palette: "aurora", setPalette: () => {}, choice: "system", setChoice: () => {}, toggleTheme: () => {},
});
export function useTheme() { return useContext(ThemeContext); }

function getInitialChoice(): ThemeChoice {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === "light" || stored === "dark" || stored === "system") return stored;
  } catch { /* storage unavailable */ }
  return "system";
}
function getInitialPalette(): Palette {
  try { const value = localStorage.getItem(PALETTE_KEY); if (value === "aurora" || value === "graphite" || value === "forest") return value; } catch { /* storage unavailable */ }
  return "aurora";
}
function systemTheme(): Theme {
  return window.matchMedia(QUERY).matches ? "dark" : "light";
}
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [palette, setPalette] = useState<Palette>(getInitialPalette);
  const [choice, setChoice] = useState<ThemeChoice>(getInitialChoice);
  const [system, setSystem] = useState<Theme>(systemTheme);
  const theme = choice === "system" ? system : choice;
  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setSystem(media.matches ? "dark" : "light");
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.palette = palette;
    document.documentElement.dataset.themeChoice = choice;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[palette][theme]);
    try { localStorage.setItem(KEY, choice); localStorage.setItem(PALETTE_KEY, palette); } catch { /* storage unavailable */ }
  }, [choice, theme, palette]);
  const toggleTheme = () => setChoice(theme === "dark" ? "light" : "dark");
  return <ThemeContext.Provider value={{ theme, choice, setChoice, palette, setPalette, toggleTheme }}>{children}</ThemeContext.Provider>;
}
