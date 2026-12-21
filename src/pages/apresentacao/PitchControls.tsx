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
  const isWarning = remainingSeconds <= 90 && remainingSeconds > 0;
  const isExpired = remainingSeconds === 0;
  const progressPct = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <>
      {/* Top hairline progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Subtle top-left exit & top-right data indicator */}
      <div className="fixed top-4 left-4 right-4 z-40 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={onExit}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#081511]/70 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-semibold text-slate-300 hover:text-white hover:border-white/25 transition-all"
          title="Voltar à Plataforma"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Voltar ao Sistema</span>
        </button>

        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#081511]/70 backdrop-blur-md px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
          <Database className={`h-3 w-3 ${dataSource === "live" ? "text-emerald-400" : "text-amber-300"}`} />
          <span>{dataSource === "live" ? "Dados ao vivo" : "Snapshot real"}</span>
          <span className="h-3 w-px bg-white/15" />
          <span className="font-mono text-white">
            {String(currentIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Floating Executive Presenter Dock */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/12 bg-[#07130f]/82 backdrop-blur-xl px-2.5 sm:px-3.5 py-1.5 shadow-[0_18px_50px_-10px_rgba(0,0,0,0.8)]">
        {/* Prev / Next */}
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-200 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          aria-label="Slide anterior"
          title="Anterior (←)"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Minimal progress dots */}
        <div className="hidden md:flex items-center gap-1.5 px-1">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onGoTo(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-6 bg-amber-300"
                  : idx < currentIndex
                    ? "w-1.5 bg-emerald-400/70 hover:bg-emerald-300"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={currentIndex === totalSlides - 1}
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-200 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          aria-label="Próximo slide"
          title="Próximo (→ ou Espaço)"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="h-5 w-px bg-white/12 mx-0.5" />

        {/* 10:00 Pitch Countdown Timer */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleTimer}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 h-8 text-xs font-mono font-bold transition-colors ${
              isExpired
                ? "bg-rose-500/20 text-rose-300 border border-rose-400/30"
                : isWarning
                  ? "bg-amber-400/20 text-amber-300 border border-amber-400/30"
                  : timerRunning
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/25"
                    : "text-slate-300 hover:bg-white/10"
            }`}
            title={timerRunning ? "Pausar cronômetro" : "Iniciar cronômetro (10 min)"}
          >
            {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{formatTimer(remainingSeconds)}</span>
          </button>
          <button
            type="button"
            onClick={onResetTimer}
            className="hidden sm:flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Reiniciar cronômetro"
            title="Reiniciar 10:00"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>

        <div className="h-5 w-px bg-white/12 mx-0.5" />

        {/* Overview Grid */}
        <button
          type="button"
          onClick={onToggleOverview}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            showOverview ? "bg-amber-400/20 text-amber-300" : "text-slate-300 hover:bg-white/10 hover:text-white"
          }`}
          aria-label="Visão geral dos slides"
          title="Visão geral (O)"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
        </button>

        {/* Speaker Notes */}
        <button
          type="button"
          onClick={onToggleNotes}
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
            showNotes ? "bg-emerald-400/20 text-emerald-300" : "text-slate-300 hover:bg-white/10 hover:text-white"
          }`}
          aria-label="Notas do apresentador"
          title="Roteiro do apresentador (N)"
        >
          <StickyNote className="h-3.5 w-3.5" />
        </button>

        {/* Fullscreen */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          aria-label={isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
          title="Tela cheia (F)"
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    </>
  );
}
