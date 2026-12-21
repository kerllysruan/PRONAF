import React, { useState } from "react";
import { motion } from "motion/react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Link2,
  ShieldCheck,
  Users,
  Lock,
  Building2,
  Rocket,
  SlidersHorizontal,
  ExternalLink,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import type { PitchMetrics } from "../types";
import { calculateScaleProjection, formatCompactBRL, formatInt } from "../pitchData";
import { AmbientBackdrop, BrowserFrame, CountUp, EXEC_EASE, SectionEyebrow } from "../PitchEffects";

interface ZoomPayload {
  src: string;
  title: string;
  caption?: string;
}

/* ── SLIDE 07: ESTEIRA DOCUMENTAL ZERO-PAPEL & RISCO ───────────────────── */
export function SlideDocumentation({
  metrics,
  onZoom,
}: {
  metrics: PitchMetrics;
  onZoom: (payload: ZoomPayload) => void;
}) {
  const { total, approved, pending, rejected, tokensIssued } = metrics.docAudit;
  const approvedPct = total > 0 ? ((approved / total) * 100).toFixed(1).replace(".", ",") : "0";
  const rejectedPct = total > 0 ? ((rejected / total) * 100).toFixed(1).replace(".", ",") : "0";
  const pendingPct = total > 0 ? ((pending / total) * 100).toFixed(1).replace(".", ",") : "0";

  const pieData = [
    { name: "Aprovados", value: approved, color: "#10b981" },
    { name: "Pendentes", value: pending, color: "#f59e0b" },
    { name: "Reprovados c/ guia", value: rejected, color: "#f43f5e" },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="emerald" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="space-y-2.5"
        >
          <SectionEyebrow index="07" label="Risco, Compliance & Zero-Papel" accent="emerald" />
          <h2
            className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.06] max-w-4xl"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            <CountUp value={total} formatter={(v) => formatInt(v)} /> documentos auditados{" "}
            <span className="text-emerald-300">antes da Central</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Donut + metrics */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#081511]/85 p-5 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="h-[220px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={88}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {pieData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#06110d",
                        borderColor: "rgba(255,255,255,0.14)",
                        borderRadius: "12px",
                        fontSize: "12px",
                        color: "#fff",
                      }}
                      formatter={(v: number) => [formatInt(v), "Arquivos"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-white tabular-nums">{approvedPct}%</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">Aprovados</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/8 px-3.5 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">Aprovados</p>
                  <p className="text-xl font-black text-white tabular-nums">
                    {formatInt(approved)} <span className="text-xs font-medium text-slate-400">({approvedPct}%)</span>
                  </p>
                </div>
                <div className="rounded-xl border border-rose-400/20 bg-rose-500/8 px-3.5 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-rose-300">Reprovados antes da fila</p>
                  <p className="text-xl font-black text-white tabular-nums">
                    {formatInt(rejected)} <span className="text-xs font-medium text-slate-400">({rejectedPct}%)</span>
                  </p>
                </div>
                <div className="rounded-xl border border-amber-400/20 bg-amber-400/8 px-3.5 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">Em revisão</p>
                  <p className="text-xl font-black text-white tabular-nums">
                    {formatInt(pending)} <span className="text-xs font-medium text-slate-400">({pendingPct}%)</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/8 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1">
                <Link2 className="h-3.5 w-3.5 text-amber-300" />
                <strong className="text-white">{formatInt(tokensIssued)}</strong> links seguros por token emitidos
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1">
                <FileCheck2 className="h-3.5 w-3.5 text-emerald-300" />
                Automatizador de Certidões integrado
              </span>
            </div>
          </motion.div>

          {/* Real Guide Screenshot + Compliance callout */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EXEC_EASE }}
            className="lg:col-span-6 space-y-4"
          >
            <BrowserFrame
              src="/pitch/screen-guia.jpg"
              alt="Documentação e Arquitetura Oficial da Plataforma"
              urlLabel="supergestao.bnb / documentacao-plataforma"
              caption="Guia oficial integrado com fluxo auditável, papel de cada usuário e operação segura"
              onZoom={onZoom}
              aspectClass="aspect-[16/9]"
            />

            <div className="rounded-2xl border border-amber-300/20 bg-amber-400/[0.06] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Por que isso importa para a Diretoria?
              </p>
              <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                Cada um dos <strong className="text-white">{formatInt(rejected)} documentos reprovados</strong> na agência foi um retrabalho evitado na mesa da Central — com motivo registrado para o produtor corrigir direto pelo celular.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 08: ECOSSISTEMA DE PROJETISTAS & FUNIL ──────────────────────── */
export function SlideEcosystem({ metrics }: { metrics: PitchMetrics }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="obsidian" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="space-y-2.5"
        >
          <SectionEyebrow index="08" label="Ecossistema & Governança" accent="amber" />
          <h2
            className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.06]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            Projetistas, funil e{" "}
            <span className="text-amber-300">governança multi-agência</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Funnel chart from real status breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#081511]/85 p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-bold text-white">Pipeline Real do Estoque ({metrics.totalProposals} propostas)</p>
                <p className="text-xs text-slate-400">Quantidade de propostas por etapa atual</p>
              </div>
              <span className="text-xs font-mono font-bold text-rose-300">
                {metrics.restrictionQty} restrições precoces
              </span>
            </div>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metrics.byStatus}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 6, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={126}
                    tick={{ fill: "#e2e8f0", fontSize: 11, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#06110d",
                      borderColor: "rgba(255,255,255,0.14)",
                      borderRadius: "12px",
                      fontSize: "12px",
                      color: "#fff",
                    }}
                    formatter={(v: number, _n, item) => [
                      `${v} prop. • ${formatCompactBRL(item?.payload?.value ?? 0)}`,
                      "Etapa",
                    ]}
                  />
                  <Bar dataKey="qty" radius={[0, 8, 8, 0]} barSize={22}>
                    {metrics.byStatus.map((s, idx) => (
                      <Cell key={idx} fill={s.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Governance Cards */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EXEC_EASE }}
            className="lg:col-span-5 flex flex-col gap-3.5"
          >
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-black text-white tabular-nums">
                  {metrics.activeProjetistasCount} projetistas ativos
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Auto-cadastro com aprovação prévia, painel próprio e submissão padronizada.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-rose-400/20 bg-rose-500/[0.06] p-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-black text-white tabular-nums">
                  {formatCompactBRL(metrics.restrictionVolume)}
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Em {metrics.restrictionQty} propostas com restrição identificada cedo — antes de ocupar a fila da Central.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Controle de Acesso Granular (RBAC)</p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Papéis dedicados (Admin, Gerente, Analista, Projetista) com isolamento por agência e logout automático por inatividade (30 min).
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Top Municipalities Strip */}
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="font-bold uppercase tracking-wider text-slate-400 mr-1">Principais praças:</span>
          {metrics.topMunicipalities.map((m) => (
            <span
              key={m.name}
              className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-slate-200"
            >
              {m.name} <strong className="text-emerald-300">{m.qty}</strong>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 09: IMPACTO & SIMULADOR INTERATIVO DE ESCALA BNB ────────────── */
export function SlideScaleSimulator({ metrics }: { metrics: PitchMetrics }) {
  const [agencies, setAgencies] = useState(25);
  const projection = calculateScaleProjection(agencies, metrics);
  const presets = [2, 10, 25, 50, 100];

  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop imageSrc="/agri_livestock_bg.jpg" imageOpacity={0.14} variant="gold" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="space-y-2.5"
        >
          <SectionEyebrow index="09" label="Simulador de Escala BNB" accent="amber" />
          <h2
            className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.06]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            O que acontece quando levamos isso{" "}
            <span className="text-amber-300">para a rede?</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90 max-w-3xl">
            Projeção linear direta com base no <strong className="text-white">ritmo real medido</strong> nas {metrics.agenciesCount} agências piloto (média de{" "}
            {formatCompactBRL(projection.perAgencyVolume)} e {Math.round(projection.perAgencyProposals)} propostas por agência).
          </p>
        </motion.div>

        {/* Interactive Slider Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EXEC_EASE }}
          className="rounded-3xl border border-amber-300/25 bg-[#081511]/90 backdrop-blur-xl p-6 sm:p-8 space-y-7 shadow-2xl"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                <SlidersHorizontal className="h-4 w-4 text-amber-300" />
                <span>Agências do Banco do Nordeste operando na plataforma</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-amber-300 tabular-nums">{agencies}</span>
                <span className="text-sm font-semibold text-slate-400">agências</span>
              </div>
            </div>

            <Slider
              value={[agencies]}
              min={2}
              max={150}
              step={1}
              onValueChange={([v]) => setAgencies(v)}
              className="py-2"
            />

            <div className="flex flex-wrap items-center gap-2">
              {presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setAgencies(p)}
                  className={`rounded-full px-3.5 py-1 text-xs font-bold transition-all ${
                    agencies === p
                      ? "bg-amber-300 text-slate-950"
                      : "bg-white/6 text-slate-300 border border-white/10 hover:bg-white/12"
                  }`}
                >
                  {p === 2 ? "2 (Piloto atual)" : `${p} agências`}
                </button>
              ))}
            </div>
          </div>

          {/* Live Projected Outputs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-amber-300/20 bg-amber-400/[0.06] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">Carteira Projetada</p>
              <p className="mt-2 text-2xl sm:text-3xl font-black text-white tabular-nums">
                {formatCompactBRL(projection.projectedVolume)}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">Propostas / Ciclo</p>
              <p className="mt-2 text-2xl sm:text-3xl font-black text-white tabular-nums">
                {formatInt(projection.projectedProposals)}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-sky-300">Docs. Digitalizados</p>
              <p className="mt-2 text-2xl sm:text-3xl font-black text-white tabular-nums">
                {formatInt(projection.projectedDocs)}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-teal-300">Rede de Projetistas</p>
              <p className="mt-2 text-2xl sm:text-3xl font-black text-white tabular-nums">
                {formatInt(projection.projectedProjetistas)}
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 border-t border-white/8 pt-3">
            <strong className="text-slate-300">Nota de transparência:</strong> Os valores acima são estimativas lineares baseadas exclusivamente na média histórica real das {metrics.agenciesCount} agências em operação hoje. Não consideram ganhos adicionais de produtividade nem efeitos sazonais.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ── SLIDE 10: PRÓXIMOS PASSOS & DECISÃO EXECUTIVA ─────────────────────── */
const ROADMAP = [
  {
    phase: "Fase 1 • 30 dias",
    title: "Consolidação Regional (2 → 10 Agências)",
    color: "border-emerald-400/35 bg-emerald-500/[0.08]",
    badge: "text-emerald-300",
    items: [
      "Replicar o modelo em mais 8 agências prioritárias no Maranhão",
      "Definir linha de base oficial de SLA e taxa de devolução na Central",
      "Capacitação rápida de gerentes e projetistas credenciados",
    ],
  },
  {
    phase: "Fase 2 • 90 dias",
    title: "Visão de Superintendência & Homologação",
    color: "border-amber-300/35 bg-amber-400/[0.08]",
    badge: "text-amber-300",
    items: [
      "Painel executivo consolidado por Superintendência Regional",
      "Revisão institucional de segurança, LGPD e governança de acesso",
      "Avaliação formal de ROI operacional com metas de conversão",
    ],
  },
  {
    phase: "Fase 3 • 180 dias",
    title: "Escala na Rede Banco do Nordeste",
    color: "border-sky-400/35 bg-sky-500/[0.08]",
    badge: "text-sky-300",
    items: [
      "Expansão estruturada para novas regionais e estados",
      "Padronização de parâmetros técnicos por vocação regional",
      "Operação orientada por dados em todo o ciclo do PRONAF",
    ],
  },
];

export function SlideRoadmap({ onExit }: { onExit: () => void }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop imageSrc="/agri_8k_wallpaper.jpg" imageOpacity={0.22} variant="hero" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="space-y-3 max-w-4xl"
        >
          <SectionEyebrow index="10" label="Decisão & Roadmap" accent="amber" />
          <h2
            className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.06]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            Do piloto validado à{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-amber-300 bg-clip-text text-transparent">
              escala no Banco do Nordeste
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300/90">
            Não propomos um salto no escuro — propomos <strong className="text-white">três marcos mensuráveis em 180 dias</strong>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {ROADMAP.map((phase, idx) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: EXEC_EASE }}
              className={`rounded-2xl border p-6 backdrop-blur-md space-y-4 ${phase.color}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-black uppercase tracking-[0.16em] ${phase.badge}`}>
                  {phase.phase}
                </span>
                <Building2 className={`h-4 w-4 ${phase.badge} opacity-80`} />
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">{phase.title}</h3>
              <ul className="space-y-2.5 text-sm text-slate-200/90">
                {phase.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${phase.badge}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Executive Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.36, ease: EXEC_EASE }}
          className="rounded-3xl border border-amber-300/30 bg-[#06120e]/88 backdrop-blur-xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-1.5 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
              <Rocket className="h-3.5 w-3.5" />
              Pedido à Diretoria Executiva
            </p>
            <p className="text-lg sm:text-xl font-bold text-white">
              Aprovar a Fase 1: expansão controlada para <span className="text-amber-300">10 agências</span> com acompanhamento mensal de SLA, volume e taxa de devolução.
            </p>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="group shrink-0 inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 px-6 py-3.5 text-sm font-black text-slate-950 shadow-[0_14px_38px_-12px_rgba(16,185,129,0.5)] hover:from-emerald-300 hover:to-teal-200 transition-all"
          >
            <span>Abrir Plataforma ao Vivo</span>
            <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>

        <p className="text-center text-xs text-slate-400 pt-1">
          Obrigado, Diretoria Executiva do Banco do Nordeste. Aberto para perguntas e demonstração ao vivo.
        </p>
      </div>
    </div>
  );
}
