import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../Context/ThemeContext";

const ThemeToggle = ({ className = "" }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`print:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-toggle)] bg-[var(--bg-toggle)] hover:bg-[var(--bg-toggle-hover)] text-[var(--text-toggle)] shadow-sm cursor-pointer transition-transform active:scale-95 shrink-0 ${className}`}
    >
      {isDark ? <Sun size={18} strokeWidth={2.2} /> : <Moon size={18} strokeWidth={2.2} />}
    </button>
  );
};

export default ThemeToggle;

