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
import {
  AmbientBackdrop,
  BNB,
  BnbSectionHeader,
  BrowserFrame,
  CountUp,
  EXEC_EASE,
} from "../PitchEffects";

interface ZoomPayload {
  src: string;
  title: string;
  caption?: string;
}

/* ── SLIDE 04: PROVA REAL EM PRODUÇÃO ──────────────────────────────────── */
export function SlideTraction({ metrics }: { metrics: PitchMetrics }) {
  const progColors = [BNB.red, BNB.orange, BNB.blue, BNB.purple, BNB.gray];

  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="bnb-light" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
        >
          <BnbSectionHeader
            index="04"
            act="Prova Real em Campo"
            title={
              <>
                Já validado na prática:{" "}
                <span style={{ color: BNB.red }}>{formatCompactBRL(metrics.totalVolume)}</span> sob gestão
              </>
            }
            subtitle={`Indicadores ${
              metrics.source === "live" ? "lidos ao vivo da base operacional" : "verificados da base real"
            } nas agências piloto do Maranhão.`}
          />
        </motion.div>

        {/* Top Real KPI Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EXEC_EASE }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5"
        >
          <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 border-t-4 border-t-[#A6193C] shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#A6193C]">Volume Gerenciado</p>
            <p className="mt-1 text-2xl sm:text-3xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.totalVolume} formatter={(v) => formatCompactBRL(v)} />
            </p>
            <p className="mt-0.5 text-[11px] text-[#646464]">
              Ticket médio {formatCompactBRL(metrics.averageTicket)}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 border-t-4 border-t-[#07A684] shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#07A684]">Propostas no Estoque</p>
            <p className="mt-1 text-2xl sm:text-3xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.totalProposals} formatter={(v) => formatInt(v)} />
            </p>
            <p className="mt-0.5 text-[11px] text-[#646464]">
              {metrics.concludedQty} concluídas ({formatCompactBRL(metrics.concludedVolume)})
            </p>
          </div>
          <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 border-t-4 border-t-[#0996B6] shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#0996B6]">Municípios Atendidos</p>
            <p className="mt-1 text-2xl sm:text-3xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.municipalitiesCount} formatter={(v) => formatInt(v)} />
            </p>
            <p className="mt-0.5 text-[11px] text-[#646464]">{metrics.agenciesCount} agências piloto (MA)</p>
          </div>
          <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 border-t-4 border-t-[#F68B1F] shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#F68B1F]">Docs. Auditados</p>
            <p className="mt-1 text-2xl sm:text-3xl font-black text-[#2B2B2B]">
              <CountUp value={metrics.docAudit.total} formatter={(v) => formatInt(v)} />
            </p>
            <p className="mt-0.5 text-[11px] text-[#646464]">{metrics.activeProjetistasCount} projetistas ativos</p>
          </div>
        </motion.div>

        {/* Real Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-7 rounded-2xl border border-[#E6E6E6] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-extrabold text-[#2B2B2B]">Evolução Acumulada da Carteira</p>
                <p className="text-[11px] text-[#646464]">Volume financeiro acumulado (R$ milhões)</p>
              </div>
              <span className="rounded-full bg-[#A6193C]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#A6193C]">
                2026 Real
              </span>
            </div>
            <div className="h-[215px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.monthlyTrend} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="bnbCumGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={BNB.red} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={BNB.red} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECECEC" vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: "#646464", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis
                    tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
                    tick={{ fill: "#646464", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E2E2",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#2B2B2B",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                    }}
                    formatter={(value: number) => [formatCompactBRL(value), "Acumulado"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="cumulativeValue"
                    stroke={BNB.red}
                    strokeWidth={3}
                    fill="url(#bnbCumGrad)"
                    animationDuration={550}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: EXEC_EASE }}
            className="lg:col-span-5 rounded-2xl border border-[#E6E6E6] bg-white p-5 shadow-sm"
          >
            <div className="mb-3">
              <p className="text-sm font-extrabold text-[#2B2B2B]">Mix por Programa de Crédito</p>
              <p className="text-[11px] text-[#646464]">Distribuição financeira real</p>
            </div>
            <div className="h-[215px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metrics.byProgram.slice(0, 4)}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 6, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECECEC" horizontal={false} />
                  <XAxis
                    type="number"
                    tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
                    tick={{ fill: "#646464", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="shortLabel"
                    width={122}
                    tick={{ fill: "#2B2B2B", fontSize: 10.5, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E2E2",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#2B2B2B",
                    }}
                    formatter={(value: number, _name, item) => [
                      `${formatCompactBRL(value)} (${item?.payload?.qty ?? 0} prop.)`,
                      "Volume",
                    ]}
                  />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={24} animationDuration={500}>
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
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E2E2E2] bg-[#FAFAFA] px-4 py-1.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#A6193C]" />
              <span className="font-extrabold text-[#2B2B2B]">{ag.name}</span>
              <span className="text-[#646464]">
                {ag.qty} propostas &bull;{" "}
                <strong className="text-[#A6193C]">{formatCompactBRL(ag.value)}</strong>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 05: PRODUTO AO VIVO — DASHBOARD EXECUTIVO ───────────────────── */
export function SlideDemoDashboard({
  onZoom,
}: {
  onZoom: (payload: ZoomPayload) => void;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="bnb-light" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
        >
          <BnbSectionHeader
            index="05"
            act="Produto em Operação"
            title={
              <>
                Agência e Superintendência enxergam{" "}
                <span style={{ color: BNB.red }}>o mesmo número, na hora</span>
              </>
            }
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-4 space-y-4"
          >
            <p className="text-sm sm:text-base text-[#646464] leading-relaxed">
              Sem consolidar planilhas na segunda-feira. O gestor acompanha cada etapa do funil em tempo real e decide onde agir antes do gargalo virar atraso.
            </p>

            <ul className="space-y-3 text-sm text-[#2B2B2B]">
              {[
                "Estoque, aprovações, desembolsos e pendências consolidados.",
                "Filtros instantâneos por mês, ano, agência, programa e projetista.",
                "Relatório executivo PDF pronto para comitês gerenciais.",
                "Clique em qualquer tela ao lado para ampliar ao vivo.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#07A684] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-[#FFE6CB]/55 border-l-4 border-[#F68B1F] px-4 py-3 text-xs text-[#4A2504]">
              <strong>Ganho imediato após implantação:</strong> visibilidade total da carteira desde o primeiro dia útil.
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EXEC_EASE }}
            className="lg:col-span-8 space-y-2.5"
          >
            <BrowserFrame
              src="/pitch/screen-dashboard.jpg"
              alt="Dashboard Executivo — SuperGestão PRONAF"
              urlLabel="supergestao / dashboard"
              onZoom={onZoom}
              aspectClass="aspect-[16/7.6]"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <BrowserFrame
                src="/pitch/screen-dashboard-charts.jpg"
                alt="Gráficos Analíticos do Dashboard"
                urlLabel="dashboard / gráficos"
                aspectClass="aspect-[16/5.8]"
                fitMode="contain"
                onZoom={onZoom}
              />
              <BrowserFrame
                src="/pitch/screen-login.jpg"
                alt="Tela de Acesso Institucional"
                urlLabel="acesso / matrícula"
                aspectClass="aspect-[16/5.8]"
                onZoom={onZoom}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 06: DIFERENCIAL TÉCNICO — PRONAF A2 & PARÂMETROS BNB ────────── */
export function SlideDemoPronafA2({
  onZoom,
}: {
  metrics?: PitchMetrics;
  onZoom: (payload: ZoomPayload) => void;
}) {
  const pillars = [
    {
      icon: FileSpreadsheet,
      color: BNB.red,
      title: "Exportação .xlsm Nativa",
      desc: "Edita apenas o XML interno (JSZip), preservando 100% das macros VBA e botões oficiais.",
    },
    {
      icon: Sliders,
      color: BNB.orange,
      title: "27 Regras • 2.001 Municípios",
      desc: "Tetos VMIC (11 UFs), suporte forrageiro (F4) e 1.875 municípios BNB (F1) já calibrados.",
    },
    {
      icon: ShieldCheck,
      color: BNB.blue,
      title: "Conformidade Técnica PDF",
      desc: "Gera parecer automático com rebanho projetado (F3) e capacidade de pastagem (F4).",
    },
    {
      icon: Lock,
      color: BNB.green,
      title: "Privacidade Local (LGPD)",
      desc: "CPF, nomes e renda do PRONAF A2 ficam somente no navegador do técnico.",
    },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop variant="bnb-light" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div className="flex-1">
            <BnbSectionHeader
              index="06"
              act="Diferencial Técnico"
              title={
                <>
                  <span style={{ color: BNB.red }}>27 regras normativas</span> e 2.001 municípios calibrados antes da fila
                </>
              }
            />
          </div>
          <span className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#07A684]/12 border border-[#07A684]/30 px-3.5 py-1.5 text-xs font-bold text-[#07A684]">
            <FileDown className="h-3.5 w-3.5" />
            Parecer PDF automático
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-7 space-y-3"
          >
            <BrowserFrame
              src="/pitch/screen-pronaf-a2.jpg"
              alt="Módulo PRONAF A2 Digital"
              urlLabel="supergestao / pronaf-a2"
              onZoom={onZoom}
              aspectClass="aspect-[16/7.0]"
            />
            <BrowserFrame
              src="/pitch/screen-parametros.jpg"
              alt="Parâmetros Técnicos e Normativos BNB"
              urlLabel="supergestao / parametros-tecnicos"
              onZoom={onZoom}
              aspectClass="aspect-[16/5.0]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-5 grid grid-cols-1 gap-3"
          >
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#E6E6E6] bg-white p-4 shadow-sm flex items-start gap-3.5"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: p.color }}
                >
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#2B2B2B]">{p.title}</h3>
                  <p className="mt-1 text-xs text-[#646464] leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
