import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Landmark,
  FileSpreadsheet,
  FileWarning,
  ShieldAlert,
  EyeOff,
  CheckCircle2,
  Box,
  Link2,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";
import type { PitchMetrics } from "../types";
import { formatCompactBRL, formatInt } from "../pitchData";
import {
  AmbientBackdrop,
  BNB,
  BnbSectionHeader,
  BrowserFrame,
  CountUp,
  EXEC_EASE,
  type MediaZoomPayload,
} from "../PitchEffects";

interface SlideHeroProps {
  metrics: PitchMetrics;
  onNext: () => void;
  onStartTimer: () => void;
}

/* ── SLIDE 01: CAPA INSTITUCIONAL BNB ──────────────────────────────────── */
export function SlideHero({ metrics, onNext, onStartTimer }: SlideHeroProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop imageSrc="/agri_8k_wallpaper.jpg" imageOpacity={0.2} variant="bnb-red" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-7">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EXEC_EASE }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F68B1F] px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-white shadow-lg">
            <Landmark className="h-3.5 w-3.5" />
            Proposta de Autorização de Implantação
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
            Agências &amp; Centrais &bull; Banco do Nordeste
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EXEC_EASE }}
          className="space-y-4 max-w-4xl"
        >
          <h1
            className="text-4xl sm:text-6xl lg:text-[4.5rem] font-black tracking-tight text-white leading-[1.03]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            SuperGestão <span style={{ color: BNB.yellow }}>PRONAF</span>
          </h1>
          <p className="text-lg sm:text-2xl text-white/90 font-normal leading-relaxed max-w-3xl">
            Controle de estoque, envio digital de documentação e validação pré-Central para{" "}
            <strong className="font-bold text-white">
              eliminar o retrabalho das agências e acelerar as centrais do BNB.
            </strong>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EXEC_EASE }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl pt-1"
        >
          <div className="rounded-2xl bg-white p-5 shadow-xl border-b-4 border-[#F68B1F]">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#A6193C]">
              Carteira Controlada
            </p>
            <p className="mt-1.5 text-3xl sm:text-4xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.totalVolume} formatter={(v) => formatCompactBRL(v)} duration={950} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#646464]">Volume real operado em estoque</p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-xl border-b-4 border-[#07A684]">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#07A684]">
              Propostas no Funil
            </p>
            <p className="mt-1.5 text-3xl sm:text-4xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.totalProposals} formatter={(v) => formatInt(v)} duration={850} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#646464]">
              {metrics.agenciesCount} agências piloto em produção
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-xl border-b-4 border-[#0996B6]">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0996B6]">
              Documentos Validados
            </p>
            <p className="mt-1.5 text-3xl sm:text-4xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.docAudit.total} formatter={(v) => formatInt(v)} duration={850} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#646464]">
              {formatInt(metrics.docAudit.rejected)} erros barrados antes da Central
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.26, ease: EXEC_EASE }}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <button
            type="button"
            onClick={() => {
              onStartTimer();
              onNext();
            }}
            className="group inline-flex items-center gap-3 rounded-full bg-[#F68B1F] px-7 py-3.5 text-sm font-black text-white shadow-[0_14px_34px_-10px_rgba(246,139,31,0.65)] hover:bg-[#FF9D38] transition-all"
          >
            <span>Iniciar Pitch (5 min)</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="text-xs text-white/80">
            Atalhos: <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px]">←</kbd>{" "}
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px]">→</kbd> navegar &bull;{" "}
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px]">N</kbd> roteiro
          </span>
        </motion.div>
      </div>
    </div>
  );
}

/* ── SLIDE 02: PROBLEMAS REAIS DAS AGÊNCIAS E CENTRAIS ─────────────────── */
const AGENCY_PROBLEMS = [
  {
    icon: EyeOff,
    title: "Sem Controle de Estoque Único",
    desc: "Propostas espalhadas em planilhas locais e cadernos — sem saber o que está aguardando entrevista, pendente de doc ou parado.",
  },
  {
    icon: FileWarning,
    title: "Cobrança Manual de Documentos",
    desc: "Produtor manda fotos soltas por WhatsApp ou traz papel na agência; equipe perde horas organizando e cobrando faltantes.",
  },
  {
    icon: FileSpreadsheet,
    title: "Planilhas .xlsm Vulneráveis",
    desc: "Digitação manual em múltiplos arquivos gera perda de macros VBA, fórmulas quebradas e versões conflitantes.",
  },
];

const CENTRAL_PROBLEMS = [
  {
    icon: ShieldAlert,
    title: "Recebe Dossiês com Erros Evitáveis",
    desc: "Documentos vencidos, ilegíveis ou incompletos chegam até a fila da Central porque não houve pré-validação estruturada.",
  },
  {
    icon: Building2,
    title: "Devoluções e Fila Congestionada",
    desc: "Cada proposta devolvida volta para o início do ciclo, consumindo duas ou três análises para uma mesma operação.",
  },
  {
    icon: EyeOff,
    title: "Inconsistência Técnica Tardia (F3 / F4)",
    desc: "Falhas de rebanho projetado ou suporte forrageiro são descobertas só na análise final, travando o SLA do banco.",
  },
];

export function SlideProblems() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="bnb-light" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EXEC_EASE }}
        >
          <BnbSectionHeader
            index="02"
            act="Problemas das Agências & Centrais"
            title={
              <>
                Onde a operação trava hoje —{" "}
                <span style={{ color: BNB.red }}>na Agência e na Central</span>
              </>
            }
            subtitle="O crédito existe e o produtor precisa. O gargalo está na falta de uma esteira única que organize o estoque, o envio documental e a validação antes da fila."
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Column 1: Agências */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="rounded-2xl border-2 border-[#F68B1F]/35 bg-white p-5 sm:p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
              <span className="rounded-full bg-[#F68B1F] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
                Na Ponta: Agências
              </span>
              <span className="text-xs font-bold text-[#646464]">Sobrecarga operacional</span>
            </div>

            <div className="space-y-3.5">
              {AGENCY_PROBLEMS.map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFE6CB] text-[#C96A0D]">
                    <p.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#2B2B2B]">{p.title}</h3>
                    <p className="text-xs text-[#646464] leading-relaxed mt-0.5">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Centrais */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="rounded-2xl border-2 border-[#A6193C]/35 bg-white p-5 sm:p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
              <span className="rounded-full bg-[#A6193C] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
                Na Retaguarda: Centrais
              </span>
              <span className="text-xs font-bold text-[#646464]">Retrabalho e fila</span>
            </div>

            <div className="space-y-3.5">
              {CENTRAL_PROBLEMS.map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#A6193C]/12 text-[#A6193C]">
                    <p.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#2B2B2B]">{p.title}</h3>
                    <p className="text-xs text-[#646464] leading-relaxed mt-0.5">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="rounded-xl bg-[#FFE6CB]/65 border-l-4 border-[#F68B1F] px-5 py-3 text-sm text-[#4A2504]">
          <strong className="text-[#A6193C]">Conclusão:</strong> Agência sem controle de estoque + Central recebendo erro evitável ={" "}
          <strong>menos contratações no mês com a mesma equipe.</strong>
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 03: BENEFÍCIOS IMEDIATOS DA PLATAFORMA ──────────────────────── */
const CORE_BENEFITS = [
  {
    icon: Box,
    color: BNB.red,
    title: "Controle de Estoque Vivo",
    desc: "Cada proposta rastreada por status, agência, programa e projetista — sem perder prazo.",
  },
  {
    icon: Link2,
    color: BNB.orange,
    title: "Envio Digital pelo Produtor",
    desc: "Link seguro por token no celular, sem login e sem papel solto na agência.",
  },
  {
    icon: ClipboardCheck,
    color: BNB.green,
    title: "Validação Pré-Central",
    desc: "Conferência item a item antes do envio: erro barrado na origem não trava a Central.",
  },
  {
    icon: ShieldCheck,
    color: BNB.blue,
    title: "Padrão Técnico + LGPD",
    desc: ".xlsm oficial com macros intactas, 27 regras BNB e sigilo local no navegador.",
  },
];

export function SlideBenefits({
  metrics,
  onZoom,
}: {
  metrics: PitchMetrics;
  onZoom: (payload: MediaZoomPayload) => void;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="bnb-light" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EXEC_EASE }}
        >
          <BnbSectionHeader
            index="03"
            act="Benefícios & Visão Geral"
            title={
              <>
                Os <span style={{ color: BNB.red }}>4 benefícios imediatos</span> na rotina do banco
              </>
            }
            subtitle={`Sem trocar sistemas core: já gerencia ${formatCompactBRL(metrics.totalVolume)} e ${formatInt(metrics.totalProposals)} propostas em produção real.`}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-5 grid grid-cols-1 gap-3"
          >
            {CORE_BENEFITS.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-[#E6E6E6] bg-white p-4 shadow-sm flex items-start gap-3.5"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: b.color }}
                >
                  <b.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#2B2B2B]">{b.title}</h3>
                  <p className="mt-0.5 text-xs text-[#646464] leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-7 space-y-2.5"
          >
            <BrowserFrame
              src="/pitch/screen-dashboard.jpg"
              alt="Central de Comando — Dashboard Executivo Real"
              urlLabel="supergestao / dashboard"
              caption="Tela real: Central de Comando com estoque, aprovações e documentação em tempo real"
              onZoom={onZoom}
              aspectClass="aspect-[16/8.6]"
            />
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#646464]">
              <CheckCircle2 className="h-4 w-4 text-[#07A684]" />
              <span>
                <strong className="text-[#2B2B2B]">Agência e Superintendência</strong> enxergam o mesmo número — sem planilhas paralelas.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
