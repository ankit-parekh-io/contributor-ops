import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "dark" | "light";
export type ThemeChoice = Theme | "system";
const KEY = "contributorops_theme";
const QUERY = "(prefers-color-scheme: dark)";

interface ThemeContextValue {
  theme: Theme;
  choice: ThemeChoice;
  setChoice: (choice: ThemeChoice) => void;
  toggleTheme: () => void;
}
const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark", choice: "system", setChoice: () => {}, toggleTheme: () => {},
});
export function useTheme() { return useContext(ThemeContext); }

function getInitialChoice(): ThemeChoice {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === "light" || stored === "dark" || stored === "system") return stored;
  } catch { /* storage unavailable */ }
  return "system";
}
function systemTheme(): Theme {
  return window.matchMedia(QUERY).matches ? "dark" : "light";
}
export function ThemeProvider({ children }: { children: ReactNode }) {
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
    document.documentElement.dataset.themeChoice = choice;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#080d1c" : "#f8fafc");
    try { localStorage.setItem(KEY, choice); } catch { /* storage unavailable */ }
  }, [choice, theme]);
  const toggleTheme = () => setChoice(theme === "dark" ? "light" : "dark");
  return <ThemeContext.Provider value={{ theme, choice, setChoice, toggleTheme }}>{children}</ThemeContext.Provider>;
}
