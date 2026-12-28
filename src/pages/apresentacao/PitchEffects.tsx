import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Maximize2, Video, Image as ImageIcon } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Paleta Oficial Banco do Nordeste (Padrão Cromático — Manual da Marca)
// Nota: Verde Agroamigo (#004B2C) é exclusivo para Agroamigo e NÃO é usado aqui.
export const BNB = {
  red: "#A6193C",       // Pantone 194 C — Cor-mãe
  redDark: "#6E0F27",   // Gradação escura oficial
  redDeep: "#4A091A",   // Capa institucional profunda
  orange: "#F68B1F",    // Pantone 151 C — Cor-mãe
  orangeDark: "#C96A0D",
  purple: "#BA2172",    // Pantone 227 C — Análoga 01
  yellow: "#FFCB05",    // Pantone 1235 C — Análoga 02
  salmon: "#FFE6CB",    // Pantone 475 C — Análoga 03 (respiro)
  gray: "#646464",      // Cool Gray 11 C — Neutra
  green: "#07A684",     // Pantone 3278 C — Complementar 01
  blue: "#0996B6",      // Pantone 313 C — Complementar 02
} as const;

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

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(value * eased);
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
  variant?: "bnb-red" | "bnb-light";
}

export function AmbientBackdrop({
  imageSrc,
  imageOpacity = 0.2,
  variant = "bnb-light",
}: AmbientBackdropProps) {
  const prefersReduced = useReducedMotion();

  if (variant === "bnb-red") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-[#7E112D]">
        {imageSrc && (
          <motion.img
            src={imageSrc}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover mix-blend-luminosity"
            style={{ opacity: imageOpacity }}
            initial={prefersReduced ? false : { scale: 1.02 }}
            animate={prefersReduced ? undefined : { scale: 1.07 }}
            transition={{ duration: 28, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          />
        )}
        {/* Gradiente institucional Vermelho Banco do Nordeste */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(166,25,60,0.96) 0%, rgba(122,16,42,0.93) 55%, rgba(74,9,26,0.97) 100%)",
          }}
        />
        {/* Acento diagonal sutil em Laranja BNB */}
        <div
          className="absolute -bottom-32 -right-32 h-[520px] w-[520px] rounded-full opacity-[0.14] blur-3xl"
          style={{ backgroundColor: BNB.orange }}
        />
        <div
          className="absolute -top-24 left-1/3 h-[340px] w-[340px] rounded-full opacity-[0.07] blur-3xl"
          style={{ backgroundColor: BNB.yellow }}
        />
        {/* Moldura sutil inspirada no enquadramento geométrico BNB */}
        <div className="absolute right-[-6%] bottom-[-14%] h-[68vh] w-[68vh] rounded-[96px] border-[36px] border-[#F68B1F]/10 pointer-events-none" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-[#FFFFFF]">
      {imageSrc && (
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.035]"
        />
      )}
      {/* Brilho editorial super sutil em salmão suave BNB */}
      <div
        className="absolute -top-40 right-0 h-[420px] w-[520px] rounded-full opacity-35 blur-3xl"
        style={{ backgroundColor: BNB.salmon }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A6193C] via-[#F68B1F] to-[#A6193C] opacity-15" />
    </div>
  );
}

/**
 * Cabeçalho editorial no padrão oficial do Manual BNB:
 * Título em Laranja BNB (#F68B1F) + barra sólida Vermelho BNB (#A6193C) à direita.
 */
export function BnbSectionHeader({
  index,
  act,
  title,
  subtitle,
  dark = false,
}: {
  index: string;
  act: string;
  title: React.ReactNode;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-4">
        <span
          className="shrink-0 text-xs sm:text-sm font-black uppercase tracking-[0.18em]"
          style={{ color: dark ? BNB.yellow : BNB.orange }}
        >
          {index} &bull; {act}
        </span>
        <div
          className="h-2.5 flex-1 rounded-sm"
          style={{ backgroundColor: dark ? BNB.orange : BNB.red }}
        />
      </div>
      <h2
        className={`text-2xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight leading-[1.09] ${
          dark ? "text-white" : "text-[#2B2B2B]"
        }`}
        style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-sm sm:text-base max-w-4xl leading-relaxed ${
            dark ? "text-white/85" : "text-[#646464]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export interface MediaZoomPayload {
  src: string;
  videoSrc?: string;
  title: string;
  caption?: string;
}

interface BrowserFrameProps {
  src: string;
  videoSrc?: string;
  alt: string;
  urlLabel: string;
  caption?: string;
  onZoom?: (payload: MediaZoomPayload) => void;
  className?: string;
  aspectClass?: string;
  fitMode?: "cover" | "contain";
}

export function BrowserFrame({
  src,
  videoSrc,
  alt,
  urlLabel,
  caption,
  onZoom,
  className = "",
  aspectClass = "aspect-[16/10]",
  fitMode = "cover",
}: BrowserFrameProps) {
  const [showVideo, setShowVideo] = useState(Boolean(videoSrc));

  useEffect(() => {
    setShowVideo(Boolean(videoSrc));
  }, [videoSrc]);

  return (
    <div
      className={`group relative rounded-xl border border-[#E2E2E2] bg-white shadow-[0_14px_40px_-16px_rgba(166,25,60,0.18)] overflow-hidden ${
        onZoom ? "cursor-zoom-in" : ""
      } ${className}`}
      onClick={() => onZoom?.({ src, videoSrc, title: alt, caption })}
    >
      {/* Minimal browser chrome in BNB institutional neutral */}
      <div className="flex items-center gap-2 border-b border-[#EAEAEA] bg-[#F7F7F7] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#A6193C]" />
          <span className="h-2 w-2 rounded-full bg-[#F68B1F]" />
          <span className="h-2 w-2 rounded-full bg-[#07A684]" />
        </div>
        <div className="mx-auto flex items-center gap-1.5 rounded bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#646464] border border-[#E5E5E5]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#07A684]" />
          {urlLabel}
        </div>
        {videoSrc && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowVideo((v) => !v);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-[#A6193C]/10 hover:bg-[#A6193C]/20 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#A6193C] transition-colors"
            title={showVideo ? "Ver captura estática" : "Reproduzir vídeo real de uso"}
          >
            {showVideo ? <Video className="h-2.5 w-2.5" /> : <ImageIcon className="h-2.5 w-2.5" />}
            <span>{showVideo ? "Vídeo real" : "Print real"}</span>
          </button>
        )}
        {onZoom && (
          <Maximize2 className="h-3.5 w-3.5 text-[#646464] opacity-70 group-hover:opacity-100 group-hover:text-[#A6193C] transition-all" />
        )}
      </div>

      {/* Real screenshot or real looping usage video */}
      <div className={`relative w-full ${aspectClass} bg-white overflow-hidden`}>
        {videoSrc && showVideo ? (
          <video
            src={videoSrc}
            poster={src}
            autoPlay
            loop
            muted
            playsInline
            className={`h-full w-full ${
              fitMode === "contain" ? "object-contain object-center" : "object-cover object-top"
            }`}
          />
        ) : (
          <img
            src={src}
            alt={alt}
            className={`h-full w-full ${
              fitMode === "contain" ? "object-contain object-center" : "object-cover object-top"
            } transition-transform duration-500 ease-out group-hover:scale-[1.015]`}
            loading="eager"
          />
        )}
        {onZoom && (
          <div className="absolute bottom-2.5 right-2.5 rounded-full bg-[#A6193C] px-3 py-1 text-[10px] font-bold text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
            <Maximize2 className="h-3 w-3" />
            {videoSrc ? "Ampliar vídeo / tela" : "Ampliar tela"}
          </div>
        )}
      </div>
      {caption && (
        <div className="border-t border-[#EEEEEE] bg-[#FAFAFA] px-3.5 py-2 text-[11px] font-medium text-[#646464]">
          {caption}
        </div>
      )}
    </div>
  );
}

interface ScreenshotLightboxProps {
  image: MediaZoomPayload | null;
  onClose: () => void;
}

export function ScreenshotLightbox({ image, onClose }: ScreenshotLightboxProps) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-w-[1400px] w-full rounded-2xl border-2 border-[#A6193C] bg-white overflow-hidden shadow-2xl"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.24, ease: EXEC_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#A6193C] px-5 py-3 text-white">
              <div>
                <p className="text-sm font-bold">{image.title}</p>
                {image.caption && <p className="text-xs text-white/80">{image.caption}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
                aria-label="Fechar ampliação"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-white">
              {image.videoSrc ? (
                <video
                  src={image.videoSrc}
                  poster={image.src}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto block"
                />
              ) : (
                <img src={image.src} alt={image.title} className="w-full h-auto block" />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
