import React from "react";
import { RefreshCw } from "lucide-react";

/**
 * Centralized, theme-aware card refresh icon button.
 * Only triggers refresh for the specific card whose handler is passed in.
 */
const RefreshButton = ({
  onRefresh,
  loading = false,
  ariaLabel = "Refresh card",
  title,
  className = "",
}) => {
  const tooltip = title || ariaLabel;

  return (
    <button
      type="button"
      onClick={onRefresh}
      disabled={loading}
      aria-label={ariaLabel}
      aria-busy={loading}
      title={tooltip}
      className={`print:hidden inline-flex items-center justify-center w-7 h-7 rounded-full border border-[var(--border-toggle)] bg-[var(--bg-toggle)] hover:bg-[var(--bg-toggle-hover)] text-[var(--text-toggle)] shadow-xs transition-all active:scale-95 shrink-0 ${
        loading ? "opacity-75 cursor-not-allowed" : "cursor-pointer"
      } ${className}`}
    >
      <RefreshCw
        size={14}
        strokeWidth={2.2}
        className={loading ? "animate-spin" : ""}
      />
    </button>
  );
};

export default RefreshButton;

