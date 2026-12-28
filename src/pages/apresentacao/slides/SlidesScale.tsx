import React from "react";
import { motion } from "motion/react";
import {
  CheckCircle2,
  FileSpreadsheet,
  Sliders,
  Lock,
  FileCheck2,
  Users,
  Award,
  Clock,
  Shield,
  ExternalLink,
} from "lucide-react";
import type { PitchMetrics } from "../types";
import { formatInt } from "../pitchData";
import {
  AmbientBackdrop,
  BNB,
  BnbSectionHeader,
  BrowserFrame,
  EXEC_EASE,
  type MediaZoomPayload,
} from "../PitchEffects";

/* ── SLIDE 07: MELHORES PONTOS DA PLATAFORMA ───────────────────────────── */
export function SlideBestHighlights({
  metrics,
  onZoom,
}: {
  metrics: PitchMetrics;
  onZoom: (payload: MediaZoomPayload) => void;
}) {
  const highlights = [
    {
      icon: FileSpreadsheet,
      color: BNB.red,
      title: ".xlsm Oficial com Macros Intactas",
      desc: "Edição cirúrgica do XML via JSZip sem regravar a planilha — zero quebra de VBA ou botões.",
    },
    {
      icon: Sliders,
      color: BNB.orange,
      title: "27 Regras BNB • 2.001 Municípios",
      desc: "Crítica automática de suporte forrageiro (F4), rebanho (F3) e tetos VMIC (11 UFs) + Parecer PDF.",
    },
    {
      icon: FileCheck2,
      color: BNB.blue,
      title: "Automatizador de Certidões & Projetistas",
      desc: `${formatInt(metrics.activeProjetistasCount)} projetistas ativos na mesma regra e consulta ágil de regularidade.`,
    },
    {
      icon: Lock,
      color: BNB.green,
      title: "Segurança Bancária & LGPD Local",
      desc: "Dados pessoais do PRONAF A2 ficam só no navegador; RBAC por agência e auto-logout em 30 min.",
    },
  ];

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
            index="07"
            act="Melhores Pontos da Plataforma"
            title={
              <>
                Inteligência técnica, <span style={{ color: BNB.red }}>certidões e segurança</span> em um só lugar
              </>
            }
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* 3 Real Platform Screens */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-7 space-y-2.5"
          >
            <BrowserFrame
              src="/pitch/screen-pronaf-a2.jpg"
              alt="PRONAF A2 Digital — Preservação de .xlsm e LGPD"
              urlLabel="supergestao / pronaf-a2"
              onZoom={onZoom}
              aspectClass="aspect-[16/7.0]"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <BrowserFrame
                src="/pitch/screen-parametros.jpg"
                alt="Parâmetros Técnicos e Normativos BNB (27 regras / 2.001 municípios)"
                urlLabel="parametros-tecnicos"
                onZoom={onZoom}
                aspectClass="aspect-[16/7.4]"
              />
              <BrowserFrame
                src="/pitch/screen-certidoes.jpg"
                alt="Automatizador de Certidões"
                urlLabel="automatizador-certidoes"
                onZoom={onZoom}
                aspectClass="aspect-[16/7.4]"
              />
            </div>
          </motion.div>

          {/* 4 Best Points */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-5 grid grid-cols-1 gap-3"
          >
            {highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-2xl border border-[#E6E6E6] bg-white p-4 shadow-sm flex items-start gap-3.5"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: h.color }}
                >
                  <h.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#2B2B2B]">{h.title}</h3>
                  <p className="mt-0.5 text-xs text-[#646464] leading-relaxed">{h.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 08: AUTORIZAÇÃO DE IMPLANTAÇÃO (FECHAMENTO DIRETO BNB) ──────── */
const BEFORE_AFTER = [
  { area: "Controle de Estoque", before: "Planilhas soltas sem visibilidade", after: "Funil vivo em tempo real por agência e etapa" },
  { area: "Envio de Documentação", before: "Papel na agência e fotos no WhatsApp", after: "Link seguro por token direto no celular" },
  { area: "Validação Pré-Central", before: "Erros descobertos só na fila da Central", after: "Conferência item a item antes do envio" },
  { area: "Planilha PRONAF A2", before: "Risco de quebrar macros e fórmulas", after: ".xlsm intacto + 27 regras + LGPD local" },
];

export function SlideAuthorization({ onExit }: { onExit: () => void }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-6 sm:px-14 lg:px-20">
      <AmbientBackdrop imageSrc="/agri_8k_wallpaper.jpg" imageOpacity={0.14} variant="bnb-red" />

      <div className="relative z-10 mx-auto w-full max-w-6xl space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EXEC_EASE }}
        >
          <BnbSectionHeader
            index="08"
            act="Decisão Solicitada"
            dark
            title={
              <>
                Autorizar a <span style={{ color: BNB.yellow }}>Implantação Oficial</span> nas Agências &amp; Centrais
              </>
            }
            subtitle="Plataforma pronta, já validada em produção real e desenhada para eliminar retrabalho sem alterar os sistemas core do Banco do Nordeste."
          />
        </motion.div>

        {/* Before vs After Table */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
          className="rounded-2xl bg-white overflow-hidden shadow-2xl"
        >
          <div className="grid grid-cols-12 bg-[#6E0F27] text-white px-5 py-3 text-[11px] font-black uppercase tracking-wider">
            <div className="col-span-4">Pilar Operacional</div>
            <div className="col-span-4 text-white/75">Hoje (Sem Plataforma)</div>
            <div className="col-span-4 text-[#FFCB05]">Com o SuperGestão PRONAF</div>
          </div>
          <div className="divide-y divide-[#EFEFEF]">
            {BEFORE_AFTER.map((row) => (
              <div key={row.area} className="grid grid-cols-12 px-5 py-3 text-xs sm:text-sm items-center">
                <div className="col-span-4 font-extrabold text-[#2B2B2B]">{row.area}</div>
                <div className="col-span-4 text-[#646464] pr-2">{row.before}</div>
                <div className="col-span-4 font-bold text-[#07A684] flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#07A684]" />
                  <span>{row.after}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3 Guarantees */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: Shield, label: "Zero Ruptura de TI", desc: "Não substitui sistemas core; preserva o .xlsm oficial" },
            { icon: Clock, label: "Início Imediato", desc: "Sistema já em operação real, pronto para novas agências" },
            { icon: Users, label: "Adoção Provada", desc: "Agências, projetistas e produtores já utilizam na ponta" },
          ].map((g) => (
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

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: EXEC_EASE }}
          className="rounded-2xl bg-white p-5 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="space-y-1 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#A6193C]">
              <Award className="h-4 w-4 text-[#F68B1F]" />
              Deliberação da Diretoria Executiva
            </p>
            <p className="text-base sm:text-xl font-black text-[#2B2B2B]">
              Podemos autorizar a implantação oficial e definir o cronograma de ativação com as agências?
            </p>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="group shrink-0 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F68B1F] px-6 py-3.5 text-sm font-black text-white shadow-lg hover:bg-[#D9740F] transition-all"
          >
            <span>Abrir Sistema ao Vivo</span>
            <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
