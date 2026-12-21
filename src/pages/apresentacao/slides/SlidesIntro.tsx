import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  FileSpreadsheet,
  FileWarning,
  ShieldAlert,
  EyeOff,
  UserCheck,
  ClipboardList,
  Sliders,
  Link2,
  Building2,
  CheckCircle2,
  Wheat,
} from "lucide-react";
import type { PitchMetrics } from "../types";
import { formatCompactBRL, formatInt } from "../pitchData";
import { AmbientBackdrop, CountUp, EXEC_EASE, SectionEyebrow } from "../PitchEffects";

interface SlideProps {
  metrics: PitchMetrics;
  onNext: () => void;
  onStartTimer: () => void;
}

/* ── SLIDE 01: ABERTURA / HERO ─────────────────────────────────────────── */
export function SlideHero({ metrics, onNext, onStartTimer }: SlideProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop imageSrc="/agri_8k_wallpaper.jpg" imageOpacity={0.34} variant="hero" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EXEC_EASE }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/12 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-200">
            <Wheat className="h-3.5 w-3.5 text-amber-300" />
            Apresentação Executiva • Banco do Nordeste
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Em operação real • MA
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EXEC_EASE }}
          className="space-y-4 max-w-4xl"
        >
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.03]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            SuperGestão{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-emerald-300 bg-clip-text text-transparent">
              PRONAF
            </span>
          </h1>
          <p className="text-lg sm:text-2xl text-slate-200/90 font-normal leading-relaxed max-w-3xl">
            Crédito rural de ponta a ponta — da proposta técnica ao envio pronto para a Central do BNB,{" "}
            <span className="text-white font-semibold">sem retrabalho e com controle executivo em tempo real.</span>
          </p>
        </motion.div>

        {/* 3 Anchor KPIs */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: EXEC_EASE }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl pt-2"
        >
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300/90">
              Carteira sob Gestão
            </p>
            <p className="mt-2 text-3xl sm:text-4xl font-black text-white">
              <CountUp value={metrics.totalVolume} formatter={(v) => formatCompactBRL(v)} duration={1100} />
            </p>
            <p className="mt-1 text-xs text-slate-400">Volume real em estoque ativo</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300/90">
              Propostas Operadas
            </p>
            <p className="mt-2 text-3xl sm:text-4xl font-black text-white">
              <CountUp value={metrics.totalProposals} formatter={(v) => formatInt(v)} duration={950} />
            </p>
            <p className="mt-1 text-xs text-slate-400">{metrics.agenciesCount} agências piloto em produção</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300/90">
              Cobertura Territorial
            </p>
            <p className="mt-2 text-3xl sm:text-4xl font-black text-white">
              <CountUp value={metrics.municipalitiesCount} formatter={(v) => formatInt(v)} duration={850} />
            </p>
            <p className="mt-1 text-xs text-slate-400">Municípios atendidos no Maranhão</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: EXEC_EASE }}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <button
            type="button"
            onClick={() => {
              onStartTimer();
              onNext();
            }}
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-300 to-amber-400 px-7 py-3.5 text-sm font-black text-slate-950 shadow-[0_14px_38px_-12px_rgba(251,191,36,0.6)] hover:from-amber-200 hover:to-amber-300 transition-all"
          >
            <span>Iniciar Pitch (10 min)</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="text-xs text-slate-400">
            Use as setas <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-200">←</kbd>{" "}
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-200">→</kbd> ou pressione{" "}
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-200">N</kbd> para roteiro
          </span>
        </motion.div>
      </div>
    </div>
  );
}

/* ── SLIDE 02: O DESAFIO ───────────────────────────────────────────────── */
const BOTTLENECKS = [
  {
    icon: FileSpreadsheet,
    code: "01",
    title: "Planilhas Fragmentadas",
    desc: "Digitação manual em arquivos .xlsm soltos gera quebra de macros, versões duplicadas e retrabalho entre projetista e agência.",
    impact: "Risco operacional e atraso já na origem",
    accent: "text-amber-300 bg-amber-400/10 border-amber-400/20",
  },
  {
    icon: FileWarning,
    code: "02",
    title: "Devoluções na Central",
    desc: "Documentos ilegíveis, vencidos ou fora da ordem chegam até a mesa de análise antes de serem validados.",
    impact: "Fila inchada e SLA estourado",
    accent: "text-rose-300 bg-rose-400/10 border-rose-400/20",
  },
  {
    icon: ShieldAlert,
    code: "03",
    title: "Crítica Técnica Tardia",
    desc: "Inconsistências em rebanho projetado (F3) ou suporte forrageiro (F4) só aparecem depois de dias de tramitação.",
    impact: "Custo de análise multiplicado",
    accent: "text-orange-300 bg-orange-400/10 border-orange-400/20",
  },
  {
    icon: EyeOff,
    code: "04",
    title: "Estoque sem Visibilidade",
    desc: "Sem painel consolidado por agência, programa e projetista, a gestão descobre gargalos só no fechamento do mês.",
    impact: "Decisão reativa, não preventiva",
    accent: "text-violet-300 bg-violet-400/10 border-violet-400/20",
  },
];

export function SlideChallenge() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop imageSrc="/agri_familiar_bg.jpg" imageOpacity={0.14} variant="obsidian" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="space-y-3"
        >
          <SectionEyebrow index="02" label="O Desafio na Ponta" accent="amber" />
          <h2
            className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-4xl leading-[1.08]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            Onde o crédito rural{" "}
            <span className="text-amber-300">perde velocidade</span> antes de virar contrato
          </h2>
          <p className="text-base sm:text-lg text-slate-300/90 max-w-3xl">
            O apetite de crédito do Banco do Nordeste existe. A demanda do campo também. O gargalo está nos{" "}
            <strong className="text-white">4 vazamentos operacionais</strong> entre a entrevista e a Central.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {BOTTLENECKS.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.07, ease: EXEC_EASE }}
              className="rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-md p-6 hover:border-white/20 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-500">{item.code}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300/85 leading-relaxed">{item.desc}</p>
              <div className="mt-4 pt-3 border-t border-white/8 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Impacto: <span className="text-white">{item.impact}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.45 }}
          className="rounded-xl border border-emerald-400/20 bg-emerald-500/8 px-5 py-3.5 text-sm text-emerald-100 max-w-4xl"
        >
          <span className="font-bold text-emerald-300">Tese central:</span> Não precisamos reinventar o banco nem substituir sistemas core — precisamos entregar propostas <strong className="text-white">limpas, criticadas e completas</strong> na porta da Central.
        </motion.div>
      </div>
    </div>
  );
}

/* ── SLIDE 03: A SOLUÇÃO (PIPELINE 6 ETAPAS) ───────────────────────────── */
const PIPELINE_STEPS = [
  {
    step: "01",
    icon: UserCheck,
    title: "Credenciamento",
    subtitle: "Rede de Projetistas",
    desc: "Auto-cadastro com validação técnica pela agência antes de liberar acesso.",
  },
  {
    step: "02",
    icon: ClipboardList,
    title: "PRONAF A2 Digital",
    subtitle: "Excel Oficial Intacto",
    desc: "Formulário validado (zod) que gera o .xlsm preservando 100% das macros VBA.",
  },
  {
    step: "03",
    icon: Sliders,
    title: "Crítica Automática",
    subtitle: "Conformidade F3 / F4",
    desc: "Rebanho projetado, suporte forrageiro e 182 inversões checadas antes do envio.",
  },
  {
    step: "04",
    icon: Link2,
    title: "Token Zero-Papel",
    subtitle: "Envio pelo Celular",
    desc: "Produtor sobe documentos por link seguro sem login; equipe audita item a item.",
  },
  {
    step: "05",
    icon: Building2,
    title: "Pronto p/ Central",
    subtitle: "Qualidade Pré-Fila",
    desc: "Certidões rastreadas, restrições barradas cedo e pacote pronto para análise.",
  },
  {
    step: "06",
    icon: CheckCircle2,
    title: "Gestão em Tempo Real",
    subtitle: "Estoque & Diretoria",
    desc: "Dashboard vivo por agência, município, programa e projetista com PDF executivo.",
  },
];

export function SlideSolution() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="emerald" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-9">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="space-y-3"
        >
          <SectionEyebrow index="03" label="A Arquitetura da Solução" accent="emerald" />
          <h2
            className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-4xl leading-[1.08]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            Uma esteira digital única,{" "}
            <span className="text-emerald-300">da entrevista à contratação</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300/90 max-w-3xl">
            Seis etapas conectadas que eliminam o improviso na ponta e entregam previsibilidade para a agência, a Central e a Diretoria.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PIPELINE_STEPS.map((st, idx) => (
            <motion.div
              key={st.step}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08 + idx * 0.06, ease: EXEC_EASE }}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.035] p-5 hover:border-emerald-400/40 hover:bg-emerald-500/[0.06] transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300">
                  <st.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-2xl font-black text-white/15 group-hover:text-emerald-300/40 transition-colors">
                  {st.step}
                </span>
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300/90">
                {st.subtitle}
              </p>
              <h3 className="mt-1 text-base font-bold text-white">{st.title}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300/85 leading-relaxed">{st.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
        >
          <div className="rounded-xl border border-white/8 bg-black/25 px-4 py-3 text-xs text-slate-300">
            <span className="font-bold text-white">Zero ruptura:</span> preserva os arquivos .xlsm oficiais exigidos pelo fluxo atual.
          </div>
          <div className="rounded-xl border border-white/8 bg-black/25 px-4 py-3 text-xs text-slate-300">
            <span className="font-bold text-white">LGPD por design:</span> dados pessoais do PRONAF A2 processados só no navegador.
          </div>
          <div className="rounded-xl border border-white/8 bg-black/25 px-4 py-3 text-xs text-slate-300">
            <span className="font-bold text-white">Multi-agência nativo:</span> permissões granulares (RBAC) por usuário e unidade.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
