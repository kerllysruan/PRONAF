import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clock, MessageSquareQuote, X, ArrowRight, HelpCircle } from "lucide-react";
import type { PitchSlideMeta } from "./types";
import { EXEC_EASE } from "./PitchEffects";

interface PitchSpeakerNotesProps {
  open: boolean;
  slide: PitchSlideMeta;
  onClose: () => void;
}

export function PitchSpeakerNotes({ open, slide, onClose }: PitchSpeakerNotesProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: "100%", opacity: 0.8 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0.8 }}
          transition={{ duration: 0.28, ease: EXEC_EASE }}
          className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md border-l border-white/12 bg-[#06110d]/95 backdrop-blur-2xl shadow-2xl flex flex-col"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                Roteiro do Apresentador • Slide {String(slide.number).padStart(2, "0")}
              </p>
              <h3 className="text-base font-bold text-white mt-0.5">{slide.title}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 transition-colors"
              aria-label="Fechar roteiro"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-sm">
            {/* Timing cue */}
            <div className="flex items-center gap-3 rounded-xl border border-amber-400/20 bg-amber-400/8 px-4 py-2.5 text-amber-200">
              <Clock className="h-4 w-4 shrink-0 text-amber-300" />
              <div className="flex-1 flex items-center justify-between text-xs font-semibold">
                <span>Janela alvo</span>
                <span className="font-mono text-amber-300">{slide.timeRange} ({slide.targetSeconds}s)</span>
              </div>
            </div>

            {/* Opening phrase */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                <MessageSquareQuote className="h-3.5 w-3.5" />
                <span>Frase de impacto sugerida</span>
              </div>
              <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 leading-relaxed text-slate-100 italic">
                “{slide.headlineScript}”
              </p>
            </div>

            {/* Talking points */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pontos-chave para enfatizar
              </p>
              <ul className="space-y-2">
                {slide.talkingPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-slate-200/90 leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Executive Question */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Pergunta retórica à Diretoria</span>
              </div>
              <p className="text-slate-200 font-medium">{slide.executiveQuestion}</p>
            </div>

            {/* Transition hook */}
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/8 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                <ArrowRight className="h-3.5 w-3.5" />
                <span>Gancho de transição</span>
              </div>
              <p className="text-emerald-100/90 leading-relaxed">{slide.transitionHook}</p>
            </div>
          </div>

          <div className="border-t border-white/10 px-6 py-3 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Atalhos: ← → Espaço • F • O • N</span>
            <span className="text-slate-500">ESC fecha</span>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
