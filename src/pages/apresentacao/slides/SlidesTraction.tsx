import React from "react";
import { motion } from "motion/react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  CheckCircle2,
  ShieldCheck,
  FileSpreadsheet,
  Sliders,
  Lock,
  FileDown,
} from "lucide-react";
import type { PitchMetrics } from "../types";
import { formatCompactBRL, formatInt } from "../pitchData";
import { AmbientBackdrop, BrowserFrame, CountUp, EXEC_EASE, SectionEyebrow } from "../PitchEffects";

interface ZoomPayload {
  src: string;
  title: string;
  caption?: string;
}

/* ── SLIDE 04: TRAÇÃO REAL AO VIVO ─────────────────────────────────────── */
export function SlideTraction({ metrics }: { metrics: PitchMetrics }) {
  const progColors = ["#10b981", "#f59e0b", "#38bdf8", "#a78bfa", "#64748b"];

  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="gold" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-2.5">
            <SectionEyebrow index="04" label="Tração Real em Produção" accent="amber" />
            <h2
              className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.06]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
            >
              Não é conceito.{" "}
              <span className="text-emerald-300">Já está operando.</span>
            </h2>
          </div>
          <div className="text-left sm:text-right text-xs text-slate-400">
            <p className="font-semibold text-slate-200">
              {metrics.source === "live" ? "Sincronizado ao vivo com Supabase" : "Snapshot verificado da base real"}
            </p>
            <p>
              {metrics.byAgency.map((a) => `${a.name} (${a.qty})`).join(" • ")}
            </p>
          </div>
        </motion.div>

        {/* Top Real KPI Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5"
        >
          <div className="rounded-2xl border border-amber-300/25 bg-amber-400/[0.06] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300">Volume Gerenciado</p>
            <p className="mt-1.5 text-2xl sm:text-3xl font-black text-white">
              <CountUp value={metrics.totalVolume} formatter={(v) => formatCompactBRL(v)} />
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Ticket médio {formatCompactBRL(metrics.averageTicket)}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.05] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">Propostas no Estoque</p>
            <p className="mt-1.5 text-2xl sm:text-3xl font-black text-white">
              <CountUp value={metrics.totalProposals} formatter={(v) => formatInt(v)} />
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {metrics.concludedQty} concluídas ({formatCompactBRL(metrics.concludedVolume)})
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300">Municípios Atendidos</p>
            <p className="mt-1.5 text-2xl sm:text-3xl font-black text-white">
              <CountUp value={metrics.municipalitiesCount} formatter={(v) => formatInt(v)} />
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">{metrics.agenciesCount} agências piloto (MA)</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-300">Docs. Auditados</p>
            <p className="mt-1.5 text-2xl sm:text-3xl font-black text-white">
              <CountUp value={metrics.docAudit.total} formatter={(v) => formatInt(v)} />
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">{metrics.activeProjetistasCount} projetistas ativos</p>
          </div>
        </motion.div>

        {/* Real Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Cumulative Volume Chart */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EXEC_EASE }}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#081511]/80 p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-bold text-white">Evolução Acumulada da Carteira</p>
                <p className="text-[11px] text-slate-400">Volume financeiro acumulado (R$ milhões)</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                2026 Real
              </span>
            </div>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.monthlyTrend} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="pitchCumGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis
                    tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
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
                    formatter={(value: number) => [formatCompactBRL(value), "Acumulado"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="cumulativeValue"
                    stroke="#34d399"
                    strokeWidth={2.5}
                    fill="url(#pitchCumGrad)"
                    animationDuration={650}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Program Breakdown Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EXEC_EASE }}
            className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#081511]/80 p-5"
          >
            <div className="mb-3">
              <p className="text-xs font-bold text-white">Mix por Programa de Crédito</p>
              <p className="text-[11px] text-slate-400">Distribuição financeira da carteira real</p>
            </div>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metrics.byProgram.slice(0, 4)}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 6, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                  <XAxis
                    type="number"
                    tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
                    tick={{ fill: "#94a3b8", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="shortLabel"
                    width={122}
                    tick={{ fill: "#e2e8f0", fontSize: 10.5, fontWeight: 600 }}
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
                    formatter={(value: number, _name, item) => [
                      `${formatCompactBRL(value)} (${item?.payload?.qty ?? 0} prop.)`,
                      "Volume",
                    ]}
                  />
                  <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={24} animationDuration={600}>
                    {metrics.byProgram.slice(0, 4).map((_, i) => (
                      <Cell key={i} fill={progColors[i % progColors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Agency Pills */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {metrics.byAgency.map((ag) => (
            <div
              key={ag.name}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-bold text-white">{ag.name}</span>
              <span className="text-slate-400">
                {ag.qty} propostas • <span className="text-amber-300 font-semibold">{formatCompactBRL(ag.value)}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 05: DEMO REAL — DASHBOARD EXECUTIVO ─────────────────────────── */
export function SlideDemoDashboard({
  onZoom,
}: {
  onZoom: (payload: ZoomPayload) => void;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="emerald" />

      <div className="relative z-10 mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Left Narrative */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: EXEC_EASE }}
          className="lg:col-span-5 space-y-5"
        >
          <SectionEyebrow index="05" label="Tela Real da Plataforma" accent="emerald" />
          <h2
            className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-[1.08]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
          >
            Controle executivo{" "}
            <span className="text-emerald-300">em uma única tela</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
            Gerência de agência e Superintendência enxergam o mesmo número — atualizado automaticamente sem planilhas paralelas.
          </p>

          <ul className="space-y-3 text-sm text-slate-200">
            {[
              "Visão consolidada do estoque, aprovações, desembolsos e pendências.",
              "Filtros instantâneos por mês, ano, agência, programa e projetista.",
              "Exportação de relatório executivo em PDF pronto para comitês.",
              "Clique na tela ao lado para ampliar durante perguntas da Diretoria.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-1 text-[11px] text-slate-400">
            Captura real obtida diretamente do módulo <span className="text-white font-semibold">Dashboard</span> em operação.
          </div>
        </motion.div>

        {/* Right Real Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EXEC_EASE }}
          className="lg:col-span-7 space-y-3"
        >
          <BrowserFrame
            src="/pitch/screen-dashboard.jpg"
            alt="Dashboard Executivo — SuperGestão PRONAF"
            urlLabel="supergestao.bnb / dashboard"
            caption="KPIs consolidados e acompanhamento de metas e estoque em tempo real"
            onZoom={onZoom}
          />
          <div className="grid grid-cols-2 gap-3">
            <BrowserFrame
              src="/pitch/screen-dashboard-charts.jpg"
              alt="Gráficos Analíticos do Dashboard"
              urlLabel="dashboard / gráficos"
              aspectClass="aspect-[16/8]"
              fitMode="contain"
              onZoom={onZoom}
            />
            <BrowserFrame
              src="/pitch/screen-login.jpg"
              alt="Tela de Acesso Institucional"
              urlLabel="acesso / matrícula"
              aspectClass="aspect-[16/8]"
              onZoom={onZoom}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ── SLIDE 06: DEMO REAL — PRONAF A2 + PARÂMETROS TÉCNICOS ─────────────── */
export function SlideDemoPronafA2({
  onZoom,
}: {
  metrics?: PitchMetrics;
  onZoom: (payload: ZoomPayload) => void;
}) {
  const pillars = [
    {
      icon: FileSpreadsheet,
      title: "Exportação .xlsm Nativa",
      desc: "Edita apenas o XML interno (JSZip), preservando 100% das macros VBA e botões oficiais.",
    },
    {
      icon: Sliders,
      title: "27 Regras Normativas • 2.001 Municípios",
      desc: "Motor calibrado com tetos VMIC (11 UFs), suporte forrageiro (F4) e 1.875 municípios BNB (F1).",
    },
    {
      icon: ShieldCheck,
      title: "Suporte Forrageiro & F3/F4",
      desc: "Cálculo automático de rebanho projetado e capacidade de pastagem antes do envio.",
    },
    {
      icon: Lock,
      title: "Privacidade Local (LGPD)",
      desc: "CPF, nomes e renda do PRONAF A2 ficam somente no navegador — zero tráfego desnecessário.",
    },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="obsidian" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div className="space-y-2.5">
            <SectionEyebrow index="06" label="Motor Técnico PRONAF A2" accent="amber" />
            <h2
              className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.06]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', sans-serif" }}
            >
              A planilha oficial virou{" "}
              <span className="text-amber-300">inteligência validada</span>
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-200">
            <FileDown className="h-3.5 w-3.5" />
            Gera PDF de Conformidade Técnica
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Dual real screenshots */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-7 space-y-3"
          >
            <BrowserFrame
              src="/pitch/screen-pronaf-a2.jpg"
              alt="Módulo PRONAF A2 Digital"
              urlLabel="supergestao.bnb / pronaf-a2"
              caption="Tela limpa sem PII: assistente guiado com exportação .xlsm preservando macros"
              onZoom={onZoom}
              aspectClass="aspect-[16/9]"
            />
            <BrowserFrame
              src="/pitch/screen-parametros.jpg"
              alt="Módulo de Parâmetros Técnicos e Inversões"
              urlLabel="supergestao.bnb / parametros-tecnicos"
              caption="Motor de parâmetros e crítica técnica unificado"
              onZoom={onZoom}
              aspectClass="aspect-[16/6.5]"
            />
          </motion.div>

          {/* 4 Technical Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EXEC_EASE }}
            className="lg:col-span-5 grid grid-cols-1 gap-3"
          >
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 flex items-start gap-3.5 hover:border-amber-300/35 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/12 border border-amber-300/25 text-amber-300">
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{p.title}</h3>
                  <p className="mt-1 text-xs text-slate-300/85 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
