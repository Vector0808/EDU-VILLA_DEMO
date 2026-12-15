import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUp, Check, Link2, Send, Trash2 } from "lucide-react";

/**
 * GSAP-powered contextual inline loader for action buttons across Admin, Teacher, and Student portals.
 * Variants: "payment" | "send" | "upload" | "link" | "attendance" | "save" | "delete"
 */
const ActionButtonLoader = ({
  variant = "save",
  label = "Processing...",
  compact = false,
  className = "",
}) => {
  const scopeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (variant === "payment") {
        // Rupee coin glides smoothly along a transfer track with subtle trail pulse
        const tl = gsap.timeline({ repeat: -1 });
        tl.fromTo(
          ".gsap-rupee-coin",
          { x: compact ? -3 : -6, scale: 0.9, opacity: 0.75, rotate: -10 },
          {
            x: compact ? 3 : 8,
            scale: 1.12,
            opacity: 1,
            rotate: 10,
            duration: 0.55,
            ease: "power2.inOut",
          }
        ).to(".gsap-rupee-coin", {
          x: compact ? -3 : -6,
          scale: 0.9,
          opacity: 0.75,
          rotate: -10,
          duration: 0.45,
          ease: "power2.inOut",
        });

        gsap.fromTo(
          ".gsap-rupee-trail",
          { opacity: 0.2, scale: 0.75 },
          {
            opacity: 1,
            scale: 1.1,
            duration: 0.45,
            stagger: 0.14,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      } else if (variant === "send") {
        gsap.fromTo(
          ".gsap-send-plane",
          { x: -3, y: 2, rotate: -6 },
          {
            x: 4,
            y: -3,
            rotate: 6,
            duration: 0.55,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
          }
        );
      } else if (variant === "upload") {
        gsap.fromTo(
          ".gsap-upload-arrow",
          { y: 3, opacity: 0.65 },
          {
            y: -3,
            opacity: 1,
            duration: 0.5,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut",
          }
        );
        gsap.fromTo(
          ".gsap-upload-bar",
          { scaleY: 0.45, opacity: 0.5 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.12,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "bottom center",
          }
        );
      } else if (variant === "link") {
        gsap.to(".gsap-link-icon", {
          rotation: 360,
          duration: 1.35,
          repeat: -1,
          ease: "none",
        });
        gsap.fromTo(
          ".gsap-wave-dot",
          { y: 0, opacity: 0.35 },
          {
            y: -3,
            opacity: 1,
            duration: 0.38,
            stagger: 0.12,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      } else if (variant === "delete") {
        gsap.fromTo(
          ".gsap-delete-icon",
          { scale: 0.9, rotate: -8 },
          {
            scale: 1.1,
            rotate: 8,
            duration: 0.32,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      } else {
        // "save" & "attendance": smooth GSAP ring rotation + staggered dot pulse
        gsap.to(".gsap-ring-spin", {
          rotation: 360,
          duration: 0.85,
          repeat: -1,
          ease: "none",
        });
        gsap.fromTo(
          ".gsap-wave-dot",
          { scale: 0.7, opacity: 0.35 },
          {
            scale: 1.15,
            opacity: 1,
            duration: 0.4,
            stagger: 0.12,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }
    }, scopeRef);

    return () => ctx.revert();
  }, [variant, compact]);

  const renderIcon = () => {
    if (variant === "payment") {
      return (
        <span className="inline-flex items-center gap-1 shrink-0">
          {!compact && (
            <span className="inline-flex items-center gap-0.5 mr-0.5">
              <span className="gsap-rupee-trail w-1 h-1 rounded-full bg-current" />
              <span className="gsap-rupee-trail w-1 h-1 rounded-full bg-current" />
            </span>
          )}
          <span
            className={`gsap-rupee-coin inline-flex items-center justify-center rounded-full border border-current/70 bg-white/20 font-bold leading-none ${
              compact ? "w-4 h-4 text-[10px]" : "w-5 h-5 text-[11px]"
            }`}
          >
            ₹
          </span>
        </span>
      );
    }

    if (variant === "send") {
      return (
        <Send
          size={compact ? 13 : 15}
          className="gsap-send-plane shrink-0"
        />
      );
    }

    if (variant === "upload") {
      return (
        <span className="inline-flex items-end gap-1 shrink-0">
          <ArrowUp size={compact ? 13 : 15} className="gsap-upload-arrow" />
          <span className="inline-flex items-end gap-0.5 h-3">
            <span className="gsap-upload-bar w-0.5 h-2 rounded-full bg-current" />
            <span className="gsap-upload-bar w-0.5 h-3 rounded-full bg-current" />
            <span className="gsap-upload-bar w-0.5 h-2.5 rounded-full bg-current" />
          </span>
        </span>
      );
    }

    if (variant === "link") {
      return (
        <span className="inline-flex items-center gap-1 shrink-0">
          <Link2 size={compact ? 13 : 15} className="gsap-link-icon" />
        </span>
      );
    }

    if (variant === "delete") {
      return (
        <Trash2 size={compact ? 13 : 15} className="gsap-delete-icon shrink-0" />
      );
    }

    if (variant === "attendance") {
      return (
        <span className="inline-flex items-center gap-1 shrink-0">
          <span className="relative inline-flex items-center justify-center w-4 h-4">
            <span className="gsap-ring-spin absolute inset-0 rounded-full border-2 border-current border-t-transparent" />
            <Check size={9} strokeWidth={3} />
          </span>
        </span>
      );
    }

    return (
      <span className="gsap-ring-spin inline-block w-4 h-4 rounded-full border-2 border-current border-t-transparent shrink-0" />
    );
  };

  return (
    <span
      ref={scopeRef}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap ${className}`}
    >
      {renderIcon()}
      {!compact && label && <span>{label}</span>}
    </span>
  );
};

export default ActionButtonLoader;

