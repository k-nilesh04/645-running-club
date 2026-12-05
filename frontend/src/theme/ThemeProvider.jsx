import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);

function readTheme() {
  // Every fresh website visit starts in light mode, regardless of the
  // previous session's toggle or the operating system's color preference.
  return "light";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#151a16" : "#f1eee6");
  }, [theme]);

  const applyTheme = useCallback(nextTheme => {
    const value = nextTheme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = value;
    document.documentElement.style.colorScheme = value;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", value === "dark" ? "#151a16" : "#f1eee6");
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
