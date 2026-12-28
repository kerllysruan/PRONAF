import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  StickyNote,
  Database,
  ArrowLeft,
} from "lucide-react";

interface PitchControlsProps {
  currentIndex: number;
  totalSlides: number;
  isDarkSlide: boolean;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  showNotes: boolean;
  onToggleNotes: () => void;
  showOverview: boolean;
  onToggleOverview: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  remainingSeconds: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  dataSource: "live" | "snapshot";
  onExit: () => void;
}

function formatTimer(seconds: number): string {
  const clamped = Math.max(0, seconds);
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function PitchControls({
  currentIndex,
  totalSlides,
  isDarkSlide,
  onPrev,
  onNext,
  onGoTo,
  showNotes,
  onToggleNotes,
  showOverview,
  onToggleOverview,
  isFullscreen,
  onToggleFullscreen,
  remainingSeconds,
  timerRunning,
  onToggleTimer,
  onResetTimer,
  dataSource,
  onExit,
}: PitchControlsProps) {
  const isWarning = remainingSeconds <= 45 && remainingSeconds > 0;
  const isExpired = remainingSeconds === 0;
  const progressPct = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <>
      {/* Top hairline progress bar in official BNB Red + Orange */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-black/10">
        <div
          className="h-full bg-gradient-to-r from-[#A6193C] to-[#F68B1F] transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Top minimal chrome */}
      <div className="fixed top-3.5 left-4 right-4 z-40 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={onExit}
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all shadow-sm ${
            isDarkSlide
              ? "bg-white/12 text-white border border-white/20 hover:bg-white/20 backdrop-blur-md"
              : "bg-white text-[#646464] border border-[#E0E0E0] hover:border-[#A6193C] hover:text-[#A6193C]"
          }`}
          title="Voltar à Plataforma"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Voltar ao Sistema</span>
        </button>

        <div
          className={`pointer-events-auto inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow-sm ${
            isDarkSlide
              ? "bg-white/12 text-white border border-white/20 backdrop-blur-md"
              : "bg-white text-[#646464] border border-[#E0E0E0]"
          }`}
        >
          <Database
            className="h-3 w-3"
            style={{ color: dataSource === "live" ? "#07A684" : "#F68B1F" }}
          />
          <span>{dataSource === "live" ? "Dados ao vivo" : "Snapshot real"}</span>
          <span className={`h-3 w-px ${isDarkSlide ? "bg-white/25" : "bg-[#DDDDDD]"}`} />
          <span
            className="px-2 py-0.5 rounded font-mono text-white"
            style={{ backgroundColor: isDarkSlide ? "#F68B1F" : "#A6193C" }}
          >
            {String(currentIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Floating Executive Presenter Dock — styled in BNB dark neutral (#2B2B2B) */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 backdrop-blur-xl px-2.5 sm:px-3.5 py-1.5 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.45)]"
        style={{ backgroundColor: "rgba(43, 43, 43, 0.94)" }}
      >
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/12 disabled:opacity-30 transition-colors"
          aria-label="Slide anterior"
          title="Anterior (←)"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Progress dots in BNB Red / Orange / White */}
        <div className="hidden md:flex items-center gap-1.5 px-1">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onGoTo(idx)}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: idx === currentIndex ? 24 : 6,
                backgroundColor:
                  idx === currentIndex
                    ? "#F68B1F"
                    : idx < currentIndex
                      ? "#07A684"
                      : "rgba(255,255,255,0.28)",
              }}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={currentIndex === totalSlides - 1}
          className="flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/12 disabled:opacity-30 transition-colors"
          aria-label="Próximo slide"
          title="Próximo (→ ou Espaço)"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="h-5 w-px bg-white/15 mx-0.5" />

        {/* 10:00 Pitch Countdown Timer */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleTimer}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 h-8 text-xs font-mono font-bold transition-colors ${
              isExpired
                ? "bg-[#A6193C] text-white"
                : isWarning
                  ? "bg-[#F68B1F] text-white"
                  : timerRunning
                    ? "bg-[#07A684] text-white"
                    : "text-white hover:bg-white/12"
            }`}
            title={timerRunning ? "Pausar cronômetro" : "Iniciar cronômetro (5 min)"}
          >
            {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{formatTimer(remainingSeconds)}</span>
          </button>
          <button
            type="button"
            onClick={onResetTimer}
            className="hidden sm:flex h-7 w-7 items-center justify-center rounded-full text-white/65 hover:text-white hover:bg-white/12 transition-colors"
            aria-label="Reiniciar cronômetro"
            title="Reiniciar 05:00"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>

        <div className="h-5 w-px bg-white/15 mx-0.5" />

        <button
          type="button"
          onClick={onToggleOverview}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            showOverview ? "bg-[#F68B1F] text-white" : "text-white/80 hover:bg-white/12 hover:text-white"
          }`}
          aria-label="Visão geral dos slides"
          title="Visão geral (O)"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggleNotes}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            showNotes ? "bg-[#07A684] text-white" : "text-white/80 hover:bg-white/12 hover:text-white"
          }`}
          aria-label="Notas do apresentador"
          title="Roteiro do apresentador (N)"
        >
          <StickyNote className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:bg-white/12 hover:text-white transition-colors"
          aria-label={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
          title="Tela cheia (F)"
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    </>
  );
}
