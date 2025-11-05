"use client";

import { PropsWithChildren, useEffect, useState } from "react";

export default function AppShell({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = window.localStorage.getItem("agentic-theme");
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
      document.documentElement.dataset.theme = stored;
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("agentic-theme", theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="logo">Agentic Studio</div>
        <div className="spacer" />
        <button
          className="theme-toggle"
          type="button"
          aria-label="Toggle theme"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? "🌞" : "🌛"}
        </button>
      </header>
      <main>{children}</main>
      <footer className="app-footer">
        <span>Agentic Product Customizer</span>
        <span>Craft compelling product visuals in seconds.</span>
      </footer>
    </div>
  );
}
