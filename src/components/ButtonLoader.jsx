import React from "react";
import { motion } from "motion/react";

const MotionSpan = motion.span;

/**
 * Centralized Motion-animated inline loader for API action buttons.
 */
const ButtonLoader = ({ size = 16, label = "", className = "" }) => {
  return (
    <MotionSpan
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className={`inline-flex items-center justify-center gap-2 ${className}`}
    >
      <MotionSpan
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.75, ease: "linear" }}
        style={{ width: size, height: size }}
        className="inline-block rounded-full border-2 border-current border-t-transparent shrink-0"
      />
      {label ? <span>{label}</span> : null}
    </MotionSpan>
  );
};

export default ButtonLoader;
