import React from "react";
import { ChevronDown } from "lucide-react";

const SIZE_CLASSES = {
  xs: {
    select: "h-7 pl-2.5 pr-7 text-[11px] font-medium rounded-[8px]",
    iconWrap: "right-2",
    iconSize: 13,
  },
  sm: {
    select: "h-9 pl-3 pr-8 text-[12px] font-semibold rounded-[8px]",
    iconWrap: "right-2.5",
    iconSize: 15,
  },
  md: {
    select: "h-10 pl-3.5 pr-9 text-sm font-semibold rounded-[10px]",
    iconWrap: "right-2.5",
    iconSize: 16,
  },
  lg: {
    select: "h-12 pl-3.5 pr-10 text-sm font-medium rounded-[10px]",
    iconWrap: "right-3",
    iconSize: 17,
  },
};

const VARIANT_CLASSES = {
  default: {
    select:
      "border border-[var(--border-input)] bg-[var(--bg-input-card)] text-[var(--text-primary)] shadow-xs hover:border-[var(--border-brand)] focus:border-[var(--border-brand)] focus:ring-2 focus:ring-[var(--border-brand)]/20",
    icon: "text-[var(--text-subtle)]",
  },
  form: {
    select:
      "border border-[var(--border-input)] bg-[var(--bg-input)] text-[var(--text-input)] shadow-xs hover:border-[var(--border-brand)] focus:border-[var(--border-brand)] focus:ring-2 focus:ring-[var(--border-brand)]/20",
    icon: "text-[var(--text-subtle)]",
  },
  sage: {
    select:
      "border border-[var(--border-sage)] bg-[var(--bg-input-sage)] text-[var(--text-primary)] shadow-xs hover:border-[var(--border-brand)] focus:border-[var(--border-brand)] focus:ring-2 focus:ring-[var(--border-brand)]/20",
    icon: "text-[var(--text-primary)]",
  },
  onBrand: {
    select:
      "border border-white/30 bg-white/15 hover:bg-white/20 text-white focus:border-white focus:ring-2 focus:ring-white/25",
    icon: "text-white",
  },
};

/**
 * Centralized, theme-aware select dropdown with consistent styling,
 * focus states, rounded corners, and a custom ChevronDown indicator.
 */
const SelectDropdown = ({
  size = "md",
  variant = "default",
  wrapperClassName = "",
  className = "",
  children,
  ...props
}) => {
  const sizeCfg = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const variantCfg = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;

  return (
    <div className={`relative inline-flex items-center ${wrapperClassName}`}>
      <select
        {...props}
        className={`w-full appearance-none font-['Poppins'] outline-none transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${sizeCfg.select} ${variantCfg.select} ${className}`}
      >
        {children}
      </select>
      <ChevronDown
        size={sizeCfg.iconSize}
        strokeWidth={2.2}
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${sizeCfg.iconWrap} ${variantCfg.icon}`}
      />
    </div>
  );
};

export default SelectDropdown;

