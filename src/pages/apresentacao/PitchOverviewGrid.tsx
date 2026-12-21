import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Clock } from "lucide-react";
import type { PitchSlideMeta } from "./types";
import { EXEC_EASE } from "./PitchEffects";

interface PitchOverviewGridProps {
  open: boolean;
  slides: PitchSlideMeta[];
  currentIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function PitchOverviewGrid({
  open,
  slides,
  currentIndex,
  onSelect,
  onClose,
}: PitchOverviewGridProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] bg-[#040c09]/[0.96] backdrop-blur-2xl flex flex-col p-6 sm:p-10 overflow-y-auto"
          onClick={onClose}
        >
          <div
            className="max-w-6xl w-full mx-auto space-y-6 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
                  Navegação Rápida • Pitch 10 Minutos
                </p>
                <h2 className="text-2xl font-black text-white tracking-tight mt-1">
                  Mapa da Apresentação Executiva — BNB
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 hover:bg-white/15 text-slate-200 transition-colors"
                aria-label="Fechar mapa"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {slides.map((s, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <motion.button
                    key={s.id}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.025, duration: 0.28, ease: EXEC_EASE }}
                    onClick={() => {
                      onSelect(idx);
                      onClose();
                    }}
                    className={`group text-left rounded-2xl border p-4 transition-all flex flex-col justify-between min-h-[140px] ${
                      isActive
                        ? "border-amber-300/80 bg-[#18261a] shadow-[0_0_30px_-8px_rgba(251,191,36,0.35)]"
                        : "border-white/12 bg-[#0a1813] hover:bg-[#10241d] hover:border-emerald-400/45"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-black px-2 py-0.5 rounded-md ${
                          isActive
                            ? "bg-amber-300 text-slate-950"
                            : "bg-white/10 text-emerald-300"
                        }`}
                      >
                        {String(s.number).padStart(2, "0")}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                        <Clock className="h-2.5 w-2.5" />
                        {s.timeRange}
                      </span>
                    </div>

                    <div className="space-y-1 mt-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-emerald-300 transition-colors">
                        {s.act}
                      </p>
                      <p className="text-sm font-bold text-white leading-snug">{s.title}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
