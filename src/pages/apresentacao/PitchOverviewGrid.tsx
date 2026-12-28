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
          className="fixed inset-0 z-[90] bg-[#4A091A]/[0.96] backdrop-blur-xl flex flex-col p-6 sm:p-10 overflow-y-auto"
          onClick={onClose}
        >
          <div
            className="max-w-6xl w-full mx-auto space-y-6 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFCB05]">
                  Navegação Rápida &bull; Pitch de Autorização (5 min)
                </p>
                <h2 className="text-2xl font-black text-white tracking-tight mt-1">
                  Mapa da Apresentação — Banco do Nordeste
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Fechar mapa"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {slides.map((s, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <motion.button
                    key={s.id}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.02, duration: 0.24, ease: EXEC_EASE }}
                    onClick={() => {
                      onSelect(idx);
                      onClose();
                    }}
                    className={`group text-left rounded-2xl border-2 p-4 transition-all flex flex-col justify-between min-h-[142px] ${
                      isActive
                        ? "border-[#F68B1F] bg-white text-[#2B2B2B] shadow-xl"
                        : "border-white/15 bg-[#6E0F27] text-white hover:bg-[#A6193C] hover:border-[#FFCB05]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-black px-2 py-0.5 rounded ${
                          isActive ? "bg-[#A6193C] text-white" : "bg-[#F68B1F] text-white"
                        }`}
                      >
                        {String(s.number).padStart(2, "0")}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono ${
                          isActive ? "text-[#646464]" : "text-white/75"
                        }`}
                      >
                        <Clock className="h-2.5 w-2.5" />
                        {s.timeRange}
                      </span>
                    </div>

                    <div className="space-y-1 mt-3">
                      <p
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          isActive ? "text-[#F68B1F]" : "text-[#FFCB05]"
                        }`}
                      >
                        {s.act}
                      </p>
                      <p className="text-sm font-bold leading-snug">{s.title}</p>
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
