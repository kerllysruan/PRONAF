import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Maximize2 } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export const EXEC_EASE = [0.22, 1, 0.36, 1] as const;

interface CountUpProps {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatter?: (val: number) => string;
  className?: string;
}

export function CountUp({
  value,
  duration = 950,
  decimals = 0,
  prefix = "",
  suffix = "",
  formatter,
  className = "",
}: CountUpProps) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const from = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out quartic — crisp deceleration without bounce
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(from + (value - from) * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration, prefersReduced]);

  const formatted = formatter
    ? formatter(display)
    : display.toLocaleString("pt-BR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface AmbientBackdropProps {
  imageSrc?: string;
  imageOpacity?: number;
  variant?: "hero" | "emerald" | "obsidian" | "gold";
}

export function AmbientBackdrop({
  imageSrc,
  imageOpacity = 0.22,
  variant = "obsidian",
}: AmbientBackdropProps) {
  const prefersReduced = useReducedMotion();

  const glowClass =
    variant === "hero"
      ? "from-emerald-500/18 via-amber-400/10 to-transparent"
      : variant === "gold"
        ? "from-amber-400/14 via-emerald-500/8 to-transparent"
        : variant === "emerald"
          ? "from-emerald-400/16 via-teal-500/8 to-transparent"
          : "from-emerald-500/10 via-slate-500/5 to-transparent";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {imageSrc && (
        <motion.img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: imageOpacity }}
          initial={prefersReduced ? false : { scale: 1.02 }}
          animate={prefersReduced ? undefined : { scale: 1.08 }}
          transition={{ duration: 24, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        />
      )}

      {/* Editorial dark vignette */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050e0b]/94 via-[#071510]/88 to-[#040a08]/96" />

      {/* Subtle architectural radial glow */}
      <div
        className={`absolute -top-1/3 -right-1/4 h-[85vh] w-[85vw] rounded-full bg-radial bg-gradient-to-bl ${glowClass} blur-3xl opacity-70`}
      />
      <div className="absolute -bottom-1/3 -left-1/4 h-[70vh] w-[65vw] rounded-full bg-emerald-500/6 blur-3xl" />

      {/* Subtle hairline coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
    </div>
  );
}

interface SectionEyebrowProps {
  index: string;
  label: string;
  accent?: "emerald" | "amber";
}

export function SectionEyebrow({ index, label, accent = "amber" }: SectionEyebrowProps) {
  const color =
    accent === "amber"
      ? "text-amber-300 border-amber-400/25 bg-amber-400/10"
      : "text-emerald-300 border-emerald-400/25 bg-emerald-400/10";
  const dot = accent === "amber" ? "bg-amber-300" : "bg-emerald-300";

  return (
    <div className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] ${color}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      <span className="font-mono opacity-80">{index}</span>
      <span className="h-3 w-px bg-current opacity-30" />
      <span>{label}</span>
    </div>
  );
}

interface BrowserFrameProps {
  src: string;
  alt: string;
  urlLabel: string;
  caption?: string;
  onZoom?: (payload: { src: string; title: string; caption?: string }) => void;
  className?: string;
  aspectClass?: string;
  fitMode?: "cover" | "contain";
}

export function BrowserFrame({
  src,
  alt,
  urlLabel,
  caption,
  onZoom,
  className = "",
  aspectClass = "aspect-[16/10]",
  fitMode = "cover",
}: BrowserFrameProps) {
  return (
    <div
      className={`group relative rounded-2xl border border-white/12 bg-[#0a1712]/90 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)] overflow-hidden ${
        onZoom ? "cursor-zoom-in" : ""
      } ${className}`}
      onClick={() => onZoom?.({ src, title: alt, caption })}
    >
      {/* Minimal browser chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
        </div>
        <div className="mx-auto flex items-center gap-2 rounded-md bg-black/30 px-3 py-0.5 text-[10px] font-medium text-slate-300/80 border border-white/5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {urlLabel}
        </div>
        {onZoom && (
          <Maximize2 className="h-3.5 w-3.5 text-slate-400 opacity-60 group-hover:opacity-100 group-hover:text-amber-300 transition-all" />
        )}
      </div>

      {/* Real screenshot */}
      <div className={`relative w-full ${aspectClass} ${fitMode === "contain" ? "bg-white" : "bg-slate-950"} overflow-hidden`}>
        <img
          src={src}
          alt={alt}
          className={`h-full w-full ${fitMode === "contain" ? "object-contain object-center" : "object-cover object-top"} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
          loading="eager"
        />
        {onZoom && (
          <div className="absolute bottom-3 right-3 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
            <Maximize2 className="h-3 w-3 text-amber-300" />
            Ampliar tela
          </div>
        )}
      </div>
      {caption && (
        <div className="border-t border-white/8 bg-black/25 px-4 py-2 text-[11px] text-slate-300/85">
          {caption}
        </div>
      )}
    </div>
  );
}

interface ScreenshotLightboxProps {
  image: { src: string; title: string; caption?: string } | null;
  onClose: () => void;
}

export function ScreenshotLightbox({ image, onClose }: ScreenshotLightboxProps) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-w-[1400px] w-full rounded-2xl border border-white/15 bg-[#08130f] overflow-hidden shadow-2xl"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25, ease: EXEC_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <div>
                <p className="text-sm font-bold text-white">{image.title}</p>
                {image.caption && <p className="text-xs text-slate-400">{image.caption}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 hover:bg-white/15 text-slate-200 transition-colors"
                aria-label="Fechar ampliação"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto bg-slate-950">
              <img src={image.src} alt={image.title} className="w-full h-auto block" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
