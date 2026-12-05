import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "645-theme";

function readTheme() {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch { /* Fall back to the operating-system preference when storage is unavailable. */ }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readTheme);

  // Apply the persisted theme on first render as well as on user toggles.
  // Without this, React could report "dark" while the document still used light CSS tokens.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const applyTheme = useCallback(nextTheme => {
    const value = nextTheme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = value;
    document.documentElement.style.colorScheme = value;
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch { /* The in-memory theme still works when storage is blocked. */ }
    setTheme(value);
  }, []);
  const toggleTheme = useCallback(() => applyTheme(theme === "light" ? "dark" : "light"), [applyTheme, theme]);
  const value = useMemo(() => ({ theme, toggleTheme, setTheme: applyTheme }), [theme, toggleTheme, applyTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}