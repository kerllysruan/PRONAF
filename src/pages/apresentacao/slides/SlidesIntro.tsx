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
  Landmark,
} from "lucide-react";
import type { PitchMetrics } from "../types";
import { formatCompactBRL, formatInt } from "../pitchData";
import {
  AmbientBackdrop,
  BNB,
  BnbSectionHeader,
  CountUp,
  EXEC_EASE,
} from "../PitchEffects";

interface SlideProps {
  metrics: PitchMetrics;
  onNext: () => void;
  onStartTimer: () => void;
}

/* ── SLIDE 01: CAPA INSTITUCIONAL BNB — AUTORIZAÇÃO DE IMPLANTAÇÃO ─────── */
export function SlideHero({ metrics, onNext, onStartTimer }: SlideProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop imageSrc="/agri_8k_wallpaper.jpg" imageOpacity={0.2} variant="bnb-red" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-7">
        {/* Institutional Lockup */}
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
            Banco do Nordeste &bull; PRONAF
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EXEC_EASE }}
          className="space-y-4 max-w-4xl"
        >
          <h1
            className="text-4xl sm:text-6xl lg:text-[4.5rem] font-black tracking-tight text-white leading-[1.03]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            SuperGestão{" "}
            <span style={{ color: BNB.yellow }}>PRONAF</span>
          </h1>
          <p className="text-lg sm:text-2xl text-white/90 font-normal leading-relaxed max-w-3xl">
            Uma solução pronta, validada em campo e sem ruptura para{" "}
            <strong className="font-bold text-white">acelerar contratações, eliminar retrabalho e blindar o crédito rural</strong>{" "}
            nas agências do Banco do Nordeste.
          </p>
        </motion.div>

        {/* 3 Real Evidence Anchors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EXEC_EASE }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl pt-1"
        >
          <div className="rounded-2xl bg-white p-5 shadow-xl border-b-4 border-[#F68B1F]">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#A6193C]">
              Carteira Validada
            </p>
            <p className="mt-1.5 text-3xl sm:text-4xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.totalVolume} formatter={(v) => formatCompactBRL(v)} duration={1050} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#646464]">Volume real sob gestão ativa</p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-xl border-b-4 border-[#07A684]">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#07A684]">
              Propostas Operadas
            </p>
            <p className="mt-1.5 text-3xl sm:text-4xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.totalProposals} formatter={(v) => formatInt(v)} duration={900} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#646464]">
              {metrics.agenciesCount} agências piloto em operação
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-xl border-b-4 border-[#0996B6]">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#0996B6]">
              Cobertura Real
            </p>
            <p className="mt-1.5 text-3xl sm:text-4xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.municipalitiesCount} formatter={(v) => formatInt(v)} duration={850} />
            </p>
            <p className="mt-1 text-xs font-medium text-[#646464]">Municípios atendidos no Maranhão</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EXEC_EASE }}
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

/* ── SLIDE 02: O CUSTO DE NÃO AGIR ─────────────────────────────────────── */
const BOTTLENECKS = [
  {
    icon: FileSpreadsheet,
    code: "01",
    color: BNB.red,
    title: "Planilhas Fragmentadas na Origem",
    desc: "Digitação manual em arquivos .xlsm soltos gera quebra de macros, versões duplicadas e retrabalho constante entre projetista e agência.",
    impact: "Risco operacional logo na entrada",
  },
  {
    icon: FileWarning,
    code: "02",
    color: BNB.orange,
    title: "Devoluções Evitáveis na Central",
    desc: "Documentos vencidos, ilegíveis ou fora do padrão só são barrados depois que já entraram na fila de análise.",
    impact: "SLA estourado e fila congestionada",
  },
  {
    icon: ShieldAlert,
    code: "03",
    color: BNB.purple,
    title: "Crítica Técnica Tardia (F3 / F4)",
    desc: "Inconsistências de rebanho projetado ou suporte forrageiro aparecem tarde demais, multiplicando idas e vindas da proposta.",
    impact: "Custo de análise multiplicado",
  },
  {
    icon: EyeOff,
    code: "04",
    color: BNB.gray,
    title: "Gestão no Retrovisor",
    desc: "Sem visão consolidada do estoque por agência, programa e projetista, o gargalo só aparece no fechamento do mês.",
    impact: "Decisão reativa, não preventiva",
  },
];

export function SlideChallenge() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="bnb-light" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-7">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
        >
          <BnbSectionHeader
            index="02"
            act="O Custo de Não Agir"
            title={
              <>
                Cada mês sem padrão custa{" "}
                <span style={{ color: BNB.red }}>tempo da agência e fila na Central</span>
              </>
            }
            subtitle="O apetite de crédito do Banco do Nordeste já existe. A demanda do campo também. O gargalo está nos 4 vazamentos entre a entrevista e a contratação."
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {BOTTLENECKS.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08 + idx * 0.06, ease: EXEC_EASE }}
              className="rounded-2xl border border-[#E6E6E6] bg-white p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(0,0,0,0.12)] border-l-4"
              style={{ borderLeftColor: item.color }}
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm"
                  style={{ backgroundColor: item.color }}
                >
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-black text-[#B0B0B0]">{item.code}</span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#2B2B2B]">{item.title}</h3>
              <p className="mt-1.5 text-sm text-[#646464] leading-relaxed">{item.desc}</p>
              <div className="mt-4 pt-3 border-t border-[#F0F0F0] text-[11px] font-bold uppercase tracking-wider text-[#646464]">
                Consequência:{" "}
                <span style={{ color: item.color }}>{item.impact}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.4 }}
          className="rounded-xl bg-[#FFE6CB]/65 border-l-4 border-[#F68B1F] px-5 py-3.5 text-sm text-[#4A2504]"
        >
          <strong className="text-[#A6193C]">Por que autorizar agora:</strong> Resolver esses quatro vazamentos{" "}
          <strong>não exige trocar os sistemas core</strong> nem paralisar agências — apenas padronizar a porta de entrada.
        </motion.div>
      </div>
    </div>
  );
}

/* ── SLIDE 03: IMPLANTAÇÃO SEM RUPTURA ─────────────────────────────────── */
const PIPELINE_STEPS = [
  { step: "01", icon: UserCheck, color: BNB.blue, subtitle: "Rede Externa", title: "Credenciamento", desc: "Auto-cadastro com validação técnica prévia antes do acesso." },
  { step: "02", icon: ClipboardList, color: BNB.red, subtitle: "Excel Oficial Intacto", title: "PRONAF A2 Digital", desc: "Formulário validado que exporta o .xlsm preservando 100% das macros." },
  { step: "03", icon: Sliders, color: BNB.orange, subtitle: "Regras BNB", title: "Crítica Automática", desc: "27 regras normativas, suporte forrageiro (F4) e rebanho (F3)." },
  { step: "04", icon: Link2, color: BNB.purple, subtitle: "Envio pelo Celular", title: "Token Zero-Papel", desc: "Produtor envia documentos via link seguro sem precisar de login." },
  { step: "05", icon: Building2, color: BNB.blue, subtitle: "Pré-Auditoria", title: "Pronto p/ Central", desc: "Certidões e restrições barradas cedo antes de gerar fila." },
  { step: "06", icon: CheckCircle2, color: BNB.green, subtitle: "Visão Diretoria", title: "Gestão em Tempo Real", desc: "Estoque vivo por agência, programa e projetista com PDF." },
];

export function SlideSolution() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="bnb-light" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-7">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
        >
          <BnbSectionHeader
            index="03"
            act="Implantação sem Ruptura"
            title={
              <>
                Preserva o <span style={{ color: BNB.red }}>.xlsm oficial</span> e blinda toda a esteira
              </>
            }
            subtitle="Uma camada inteligente que se encaixa no processo atual do Banco do Nordeste — entrega imediata, curva de adoção curta e risco técnico mínimo."
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PIPELINE_STEPS.map((st, idx) => (
            <motion.div
              key={st.step}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 + idx * 0.055, ease: EXEC_EASE }}
              className="rounded-2xl border border-[#E6E6E6] bg-white p-5 shadow-[0_6px_24px_-14px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_30px_-14px_rgba(166,25,60,0.22)] transition-all"
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: st.color }}
                >
                  <st.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-2xl font-black text-[#E2E2E2]">{st.step}</span>
              </div>
              <p
                className="mt-4 text-[10px] font-black uppercase tracking-[0.18em]"
                style={{ color: st.color }}
              >
                {st.subtitle}
              </p>
              <h3 className="mt-1 text-base font-extrabold text-[#2B2B2B]">{st.title}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#646464] leading-relaxed">{st.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "Zero ruptura de TI", text: "Não substitui sistemas core; alimenta-os com propostas limpas.", accent: BNB.red },
            { label: "LGPD por arquitetura", text: "Dados pessoais do PRONAF A2 processados só no navegador.", accent: BNB.green },
            { label: "Multi-agência nativo", text: "Controle de acesso granular (RBAC) por usuário e unidade.", accent: BNB.blue },
          ].map((b) => (
            <div
              key={b.label}
              className="rounded-xl bg-[#F8F8F8] border border-[#E8E8E8] px-4 py-3 text-xs text-[#646464]"
            >
              <strong className="block text-[11px] uppercase tracking-wider mb-0.5" style={{ color: b.accent }}>
                {b.label}
              </strong>
              {b.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
