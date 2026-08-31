import { useEffect, useState, useCallback } from "react";

const THEME_KEY = "portfolio:theme";
const MODE_KEY = "portfolio:mode";

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") return stored;
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function getInitialMode() {
  if (typeof window === "undefined") return "developer";
  const stored = window.localStorage.getItem(MODE_KEY);
  if (stored === "data" || stored === "developer") return stored;
  return "developer";
}

export function usePortfolioState() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [mode, setMode] = useState(getInitialMode);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    window.localStorage.setItem(MODE_KEY, mode);
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  const toggleMode = useCallback(() => {
    setMode((m) => (m === "data" ? "developer" : "data"));
  }, []);

  return { theme, setTheme, toggleTheme, mode, setMode, toggleMode };
}
