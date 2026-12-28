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
          initial={{ x: "100%", opacity: 0.9 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0.9 }}
          transition={{ duration: 0.26, ease: EXEC_EASE }}
          className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md border-l-4 border-[#A6193C] bg-white shadow-2xl flex flex-col"
        >
          <div className="flex items-center justify-between bg-[#A6193C] px-6 py-4 text-white">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFCB05]">
                Roteiro de Pitch &bull; Slide {String(slide.number).padStart(2, "0")}
              </p>
              <h3 className="text-base font-bold mt-0.5 leading-snug">{slide.title}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
              aria-label="Fechar roteiro"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-sm">
            <div className="flex items-center gap-3 rounded-xl bg-[#FFE6CB]/60 border border-[#F68B1F]/30 px-4 py-2.5 text-[#7A3E05]">
              <Clock className="h-4 w-4 shrink-0 text-[#F68B1F]" />
              <div className="flex-1 flex items-center justify-between text-xs font-bold">
                <span>Janela alvo</span>
                <span className="font-mono text-[#A6193C]">
                  {slide.timeRange} ({slide.targetSeconds}s)
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#A6193C]">
                <MessageSquareQuote className="h-3.5 w-3.5" />
                <span>Frase de abertura sugerida</span>
              </div>
              <p className="rounded-xl border-l-4 border-[#F68B1F] bg-[#FAFAFA] p-4 leading-relaxed text-[#2B2B2B] italic">
                “{slide.headlineScript}”
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#646464]">
                Argumentos-chave (foco: autorização)
              </p>
              <ul className="space-y-2">
                {slide.talkingPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[#333333] leading-relaxed">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-[#07A684] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#F68B1F]">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Pergunta estratégica à Diretoria</span>
              </div>
              <p className="text-[#2B2B2B] font-semibold">{slide.executiveQuestion}</p>
            </div>

            <div className="rounded-xl border border-[#07A684]/30 bg-[#07A684]/8 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#07A684]">
                <ArrowRight className="h-3.5 w-3.5" />
                <span>Gancho de transição</span>
              </div>
              <p className="text-[#1F4A40] leading-relaxed">{slide.transitionHook}</p>
            </div>
          </div>

          <div className="border-t border-[#EAEAEA] bg-[#F7F7F7] px-6 py-3 text-[11px] font-medium text-[#646464] flex items-center justify-between">
            <span>Atalhos: ← → Espaço &bull; F &bull; O &bull; N</span>
            <span>ESC fecha</span>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
