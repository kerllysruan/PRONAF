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
  CheckCircle2,
  FileCheck2,
  Link2,
  ShieldCheck,
  Users,
  Lock,
  SlidersHorizontal,
  ExternalLink,
  Award,
  Clock,
  Shield,
  Target,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import type { PitchMetrics } from "../types";
import { calculateScaleProjection, formatCompactBRL, formatInt } from "../pitchData";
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

/* ── SLIDE 07: MITIGAÇÃO DE RISCO & ZERO-PAPEL ─────────────────────────── */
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
    { name: "Aprovados", value: approved, color: BNB.green },
    { name: "Em revisão", value: pending, color: BNB.orange },
    { name: "Barrados c/ guia", value: rejected, color: BNB.red },
  ];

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
            index="07"
            act="Mitigação de Risco & Compliance"
            title={
              <>
                <CountUp value={total} formatter={(v) => formatInt(v)} /> documentos auditados —{" "}
                <span style={{ color: BNB.red }}>{formatInt(rejected)} erros barrados antes da Central</span>
              </>
            }
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-6 rounded-2xl border border-[#E6E6E6] bg-white p-5 shadow-sm space-y-4"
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
                      animationDuration={550}
                    >
                      {pieData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#E2E2E2",
                        borderRadius: "10px",
                        fontSize: "12px",
                        color: "#2B2B2B",
                      }}
                      formatter={(v: number) => [formatInt(v), "Arquivos"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-[#2B2B2B] tabular-nums">{approvedPct}%</span>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#07A684]">Aprovados</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl border-l-4 border-[#07A684] bg-[#07A684]/8 px-3.5 py-2.5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#07A684]">Aprovados</p>
                  <p className="text-xl font-black text-[#2B2B2B] tabular-nums">
                    {formatInt(approved)} <span className="text-xs font-medium text-[#646464]">({approvedPct}%)</span>
                  </p>
                </div>
                <div className="rounded-xl border-l-4 border-[#A6193C] bg-[#A6193C]/8 px-3.5 py-2.5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#A6193C]">Barrados antes da fila</p>
                  <p className="text-xl font-black text-[#2B2B2B] tabular-nums">
                    {formatInt(rejected)} <span className="text-xs font-medium text-[#646464]">({rejectedPct}%)</span>
                  </p>
                </div>
                <div className="rounded-xl border-l-4 border-[#F68B1F] bg-[#FFE6CB]/55 px-3.5 py-2.5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#C96A0D]">Em revisão</p>
                  <p className="text-xl font-black text-[#2B2B2B] tabular-nums">
                    {formatInt(pending)} <span className="text-xs font-medium text-[#646464]">({pendingPct}%)</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#EEEEEE] text-xs text-[#646464]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3 py-1">
                <Link2 className="h-3.5 w-3.5 text-[#A6193C]" />
                <strong className="text-[#2B2B2B]">{formatInt(tokensIssued)}</strong> links seguros por token
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3 py-1">
                <FileCheck2 className="h-3.5 w-3.5 text-[#07A684]" />
                Automatizador de Certidões
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-6 space-y-4"
          >
            <BrowserFrame
              src="/pitch/screen-guia.jpg"
              alt="Documentação Oficial da Plataforma"
              urlLabel="supergestao / documentacao-plataforma"
              caption="Manual operacional integrado para adoção rápida e auditoria em novas agências"
              onZoom={onZoom}
              aspectClass="aspect-[16/9]"
            />

            <div className="rounded-xl bg-[#FFE6CB]/65 border-l-4 border-[#F68B1F] p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#A6193C]">
                Argumento direto para Risco &amp; Compliance
              </p>
              <p className="mt-1 text-sm text-[#4A2504] leading-relaxed">
                Cada erro corrigido direto pelo celular do produtor é uma <strong>devolução evitada na Central</strong> — com rastreio completo de auditoria.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 08: PRONTIDÃO OPERACIONAL & GOVERNANÇA ──────────────────────── */
export function SlideEcosystem({ metrics }: { metrics: PitchMetrics }) {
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
            index="08"
            act="Prontidão Operacional"
            title={
              <>
                <span style={{ color: BNB.red }}>{metrics.activeProjetistasCount} projetistas</span> já operam na regra. Governança pronta para replicar.
              </>
            }
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-7 rounded-2xl border border-[#E6E6E6] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-extrabold text-[#2B2B2B]">
                  Pipeline Real do Estoque ({metrics.totalProposals} propostas)
                </p>
                <p className="text-xs text-[#646464]">Distribuição por etapa operacional</p>
              </div>
              <span className="rounded-full bg-[#A6193C]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#A6193C]">
                {metrics.restrictionQty} restrições precoces
              </span>
            </div>
            <div className="h-[255px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metrics.byStatus}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 6, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECECEC" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "#646464", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={126}
                    tick={{ fill: "#2B2B2B", fontSize: 11, fontWeight: 700 }}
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
                    formatter={(v: number, _n, item) => [
                      `${v} prop. • ${formatCompactBRL(item?.payload?.value ?? 0)}`,
                      "Etapa",
                    ]}
                  />
                  <Bar dataKey="qty" radius={[0, 6, 6, 0]} barSize={22} animationDuration={500}>
                    {metrics.byStatus.map((s, idx) => (
                      <Cell key={idx} fill={s.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-5 flex flex-col gap-3.5"
          >
            <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 shadow-sm border-l-4 border-l-[#07A684] flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#07A684] text-white">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-black text-[#2B2B2B] tabular-nums">
                  {metrics.activeProjetistasCount} projetistas ativos
                </p>
                <p className="text-xs text-[#646464] mt-1">
                  Auto-cadastro com aprovação técnica prévia e portal dedicado dentro da plataforma.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 shadow-sm border-l-4 border-l-[#A6193C] flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A6193C] text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-black text-[#2B2B2B] tabular-nums">
                  {formatCompactBRL(metrics.restrictionVolume)}
                </p>
                <p className="text-xs text-[#646464] mt-1">
                  Em {metrics.restrictionQty} propostas com restrição identificada cedo — antes de travar a Central.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 shadow-sm border-l-4 border-l-[#0996B6] flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0996B6] text-white">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#2B2B2B]">Controle de Acesso Granular (RBAC)</p>
                <p className="text-xs text-[#646464] mt-1 leading-relaxed">
                  Isolamento por agência, papéis dedicados (Admin, Gerente, Analista, Projetista) e auto-logout em 30 min.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="font-black uppercase tracking-wider text-[#646464] mr-1">Principais praças:</span>
          {metrics.topMunicipalities.map((m) => (
            <span
              key={m.name}
              className="rounded-full border border-[#E2E2E2] bg-[#FAFAFA] px-3 py-1 text-[#2B2B2B]"
            >
              {m.name} <strong className="text-[#A6193C]">{m.qty}</strong>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 09: BUSINESS CASE & SIMULADOR DE ESCALA ─────────────────────── */
export function SlideScaleSimulator({ metrics }: { metrics: PitchMetrics }) {
  const [agencies, setAgencies] = useState(10);
  const projection = calculateScaleProjection(agencies, metrics);
  const presets = [2, 10, 25, 50, 100];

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
            index="09"
            act="Business Case & Escala"
            title={
              <>
                Autorizar <span style={{ color: BNB.red }}>10 agências hoje</span> destrava escala real na rede
              </>
            }
            subtitle={`Projeção linear direta pela média real já medida nas ${metrics.agenciesCount} agências piloto (${formatCompactBRL(projection.perAgencyVolume)} e ${Math.round(projection.perAgencyProposals)} propostas por agência).`}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
          className="rounded-3xl border-2 border-[#A6193C]/20 bg-white p-6 sm:p-8 shadow-[0_18px_50px_-20px_rgba(166,25,60,0.18)] space-y-6"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-[#2B2B2B]">
                <SlidersHorizontal className="h-4 w-4 text-[#A6193C]" />
                <span>Simule a implantação na rede Banco do Nordeste</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-[#A6193C] tabular-nums">{agencies}</span>
                <span className="text-sm font-bold text-[#646464]">agências</span>
              </div>
            </div>

            <Slider
              value={[agencies]}
              min={2}
              max={150}
              step={1}
              onValueChange={([v]) => setAgencies(v)}
              className="py-2 [&_[data-orientation=horizontal]>span]:bg-[#A6193C] [&_[role=slider]]:border-[#A6193C]"
            />

            <div className="flex flex-wrap items-center gap-2">
              {presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setAgencies(p)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                    agencies === p
                      ? "bg-[#A6193C] text-white shadow-md"
                      : p === 10
                        ? "bg-[#FFE6CB] text-[#A6193C] border border-[#F68B1F]"
                        : "bg-[#F5F5F5] text-[#646464] border border-[#E2E2E2] hover:border-[#A6193C]"
                  }`}
                >
                  {p === 2 ? "2 (Piloto atual)" : p === 10 ? "10 (Fase 1 proposta)" : `${p} agências`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-[#A6193C] text-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFCB05]">Carteira Projetada</p>
              <p className="mt-2 text-2xl sm:text-3xl font-black tabular-nums">
                {formatCompactBRL(projection.projectedVolume)}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F68B1F] text-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/90">Propostas / Ciclo</p>
              <p className="mt-2 text-2xl sm:text-3xl font-black tabular-nums">
                {formatInt(projection.projectedProposals)}
              </p>
            </div>
            <div className="rounded-2xl bg-[#0996B6] text-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/90">Docs. Digitalizados</p>
              <p className="mt-2 text-2xl sm:text-3xl font-black tabular-nums">
                {formatInt(projection.projectedDocs)}
              </p>
            </div>
            <div className="rounded-2xl bg-[#07A684] text-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/90">Projetistas na Rede</p>
              <p className="mt-2 text-2xl sm:text-3xl font-black tabular-nums">
                {formatInt(projection.projectedProjetistas)}
              </p>
            </div>
          </div>

          <p className="text-[11px] text-[#646464] border-t border-[#EEEEEE] pt-3">
            <strong>Transparência metodológica:</strong> projeção estritamente linear baseada na média histórica real das {metrics.agenciesCount} agências piloto em operação — não inclui ganhos adicionais de produtividade nem efeitos sazonais.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ── SLIDE 10: DECISÃO — AUTORIZAÇÃO DE IMPLANTAÇÃO (FECHAMENTO BNB) ───── */
const PHASES = [
  {
    badge: "Fase 1 • 30 dias",
    highlight: true,
    title: "Implantação Assistida (2 → 10 agências)",
    items: [
      "Ativar 8 novas agências prioritárias no Maranhão",
      "Medir linha de base oficial de SLA e devoluções",
      "Onboarding rápido de gerentes e projetistas",
    ],
  },
  {
    badge: "Fase 2 • 90 dias",
    highlight: false,
    title: "Superintendência & Homologação",
    items: [
      "Painel regional consolidado para gestão executiva",
      "Validação formal de segurança, LGPD e RBAC",
      "Relatório de ROI e taxa de conversão pós-Fase 1",
    ],
  },
  {
    badge: "Fase 3 • 180 dias",
    highlight: false,
    title: "Escala na Rede Banco do Nordeste",
    items: [
      "Modelo replicável para novas regionais e estados",
      "Parâmetros técnicos por vocação produtiva",
      "Decisão de expansão condicionada a resultados",
    ],
  },
];

const GUARANTEES = [
  { icon: Shield, label: "Baixo Risco", desc: "Operação paralela sem desligar sistemas atuais" },
  { icon: Clock, label: "Início Imediato", desc: "Plataforma pronta e validada em campo" },
  { icon: Target, label: "Meta Mensurável", desc: "Revisão executiva objetiva em 30 dias" },
];

export function SlideRoadmap({ onExit }: { onExit: () => void }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop imageSrc="/agri_8k_wallpaper.jpg" imageOpacity={0.14} variant="bnb-red" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EXEC_EASE }}
        >
          <BnbSectionHeader
            index="10"
            act="Decisão Solicitada"
            dark
            title={
              <>
                Autorizar a <span style={{ color: BNB.yellow }}>Implantação Oficial — Fase 1</span>
              </>
            }
            subtitle="Não pedimos um salto no escuro. Pedimos autorização para expandir de 2 para 10 agências com governança e revisão em 30 dias."
          />
        </motion.div>

        {/* 3 Phases */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {PHASES.map((phase, idx) => (
            <motion.div
              key={phase.badge}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08 + idx * 0.07, ease: EXEC_EASE }}
              className={`rounded-2xl p-5 space-y-3.5 shadow-xl ${
                phase.highlight
                  ? "bg-white text-[#2B2B2B] ring-4 ring-[#F68B1F]"
                  : "bg-white/10 backdrop-blur-md text-white border border-white/20"
              }`}
            >
              <span
                className={`inline-block rounded-full px-3 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                  phase.highlight
                    ? "bg-[#A6193C] text-white"
                    : "bg-white/15 text-[#FFCB05]"
                }`}
              >
                {phase.badge}
              </span>
              <h3 className="text-base sm:text-lg font-black leading-snug">{phase.title}</h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {phase.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 mt-0.5"
                      style={{ color: phase.highlight ? BNB.green : BNB.yellow }}
                    />
                    <span className={phase.highlight ? "text-[#444444]" : "text-white/90"}>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Guarantees Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {GUARANTEES.map((g) => (
            <div
              key={g.label}
              className="rounded-xl bg-black/20 border border-white/15 px-4 py-3 flex items-center gap-3 text-white"
            >
              <g.icon className="h-5 w-5 text-[#FFCB05] shrink-0" />
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#FFCB05]">{g.label}</p>
                <p className="text-xs text-white/85">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Final Authorization Call-to-Action */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.34, ease: EXEC_EASE }}
          className="rounded-2xl bg-white p-5 sm:p-6 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="space-y-1 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#A6193C]">
              <Award className="h-4 w-4 text-[#F68B1F]" />
              Deliberação da Diretoria Executiva
            </p>
            <p className="text-base sm:text-xl font-black text-[#2B2B2B] leading-snug">
              Podemos aprovar o início da <span className="text-[#A6193C]">Fase 1 (10 agências)</span> e definir o ponto focal técnico nesta semana?
            </p>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="group shrink-0 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F68B1F] px-6 py-3.5 text-sm font-black text-white shadow-lg hover:bg-[#D9740F] transition-all"
          >
            <span>Demonstrar Plataforma ao Vivo</span>
            <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
