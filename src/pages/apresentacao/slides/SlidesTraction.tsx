import React from "react";
import { motion } from "motion/react";
import {
  CheckCircle2,
  Box,
  Link2,
  UploadCloud,
  ClipboardCheck,
  ShieldAlert,
  Send,
} from "lucide-react";
import type { PitchMetrics } from "../types";
import { formatCompactBRL, formatInt } from "../pitchData";
import {
  AmbientBackdrop,
  BNB,
  BnbSectionHeader,
  BrowserFrame,
  EXEC_EASE,
  type MediaZoomPayload,
} from "../PitchEffects";

/* ── SLIDE 04: CONTROLE DE ESTOQUE EM TEMPO REAL (VÍDEO REAL) ──────────── */
export function SlideStockControl({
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
            index="04"
            act="Controle de Estoque"
            title={
              <>
                Controle total do <span style={{ color: BNB.red }}>estoque da agência</span> até a Central
              </>
            }
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left Real Usage Video + Still */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-7 space-y-2.5"
          >
            <BrowserFrame
              src="/pitch/screen-estoque.jpg"
              videoSrc="/pitch/video-estoque.webm"
              alt="Uso Real: Controle de Estoque de Propostas"
              urlLabel="supergestao / estoque"
              caption="Gravação real de uso do módulo Estoque (alterna entre vídeo em loop e print)"
              onZoom={onZoom}
              aspectClass="aspect-[16/9]"
            />
          </motion.div>

          {/* Right Benefits & Real Numbers */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-5 space-y-3.5"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E6E6E6] bg-white p-3.5 border-t-4 border-t-[#A6193C] shadow-sm">
                <p className="text-[10px] font-black uppercase tracking-wider text-[#A6193C]">Em Gestão</p>
                <p className="mt-1 text-xl font-black text-[#2B2B2B] tabular-nums">
                  {formatCompactBRL(metrics.totalVolume)}
                </p>
                <p className="text-[11px] text-[#646464]">{formatInt(metrics.totalProposals)} propostas</p>
              </div>
              <div className="rounded-xl border border-[#E6E6E6] bg-white p-3.5 border-t-4 border-t-[#07A684] shadow-sm">
                <p className="text-[10px] font-black uppercase tracking-wider text-[#07A684]">Autorizado Central</p>
                <p className="mt-1 text-xl font-black text-[#2B2B2B] tabular-nums">
                  {formatInt(metrics.authorizedCentralQty)} prop.
                </p>
                <p className="text-[11px] text-[#646464]">{formatCompactBRL(metrics.authorizedCentralVolume)}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 space-y-2.5 shadow-sm">
              <p className="text-xs font-black uppercase tracking-wider text-[#F68B1F] flex items-center gap-1.5">
                <Box className="h-3.5 w-3.5" />
                O que o módulo resolve na agência
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#2B2B2B]">
                {[
                  "Rastreio por etapa: Entrevista → Doc. → Autorizado Central → Enviado → Concluído.",
                  "Restrições detectadas cedo (" + metrics.restrictionQty + " casos / " + formatCompactBRL(metrics.restrictionVolume) + " evitados na fila).",
                  "Geração direta do link de envio documental e relatório executivo em PDF.",
                ].map((txt, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#07A684] shrink-0 mt-0.5" />
                    <span>{txt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 05: ENVIO DE DOCUMENTAÇÃO PELO PRODUTOR (VÍDEO REAL) ────────── */
export function SlideDocSubmission({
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
            index="05"
            act="Envio de Documentação"
            title={
              <>
                Produtor envia pelo celular —{" "}
                <span style={{ color: BNB.red }}>sem login e zero papel</span>
              </>
            }
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-5 space-y-3.5"
          >
            <div className="rounded-2xl bg-[#A6193C] text-white p-5 shadow-md">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#FFCB05]">
                Envio Seguro por Token Único
              </p>
              <p className="mt-1.5 text-3xl font-black tabular-nums">
                {formatInt(metrics.docAudit.tokensIssued)} links emitidos
              </p>
              <p className="mt-1 text-xs text-white/85">
                Acesso direto para o produtor ou projetista enviar os arquivos da proposta sem precisar de cadastro ou senha.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 space-y-2.5 shadow-sm">
              {[
                {
                  icon: UploadCloud,
                  color: BNB.orange,
                  title: "Checklist Guiado com Progresso",
                  desc: "Mostra exatamente quais documentos são obrigatórios e quantos faltam.",
                },
                {
                  icon: Link2,
                  color: BNB.blue,
                  title: "Validação de CAR e Inversões",
                  desc: "Formatação automática de CAR e seleção de itens financiáveis na própria tela.",
                },
                {
                  icon: Send,
                  color: BNB.green,
                  title: "Fim do WhatsApp Desorganizado",
                  desc: "Cada arquivo já entra vinculado à proposta correta e pronto para conferência.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white mt-0.5"
                    style={{ backgroundColor: item.color }}
                  >
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#2B2B2B]">{item.title}</p>
                    <p className="text-[11px] text-[#646464] leading-snug mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Real Video of /enviar-documentacao */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-7"
          >
            <BrowserFrame
              src="/pitch/screen-envio-doc.jpg"
              videoSrc="/pitch/video-envio-doc.webm"
              alt="Uso Real: Envio de Documentação por Token Seguro"
              urlLabel="supergestao / enviar-documentacao"
              caption="Gravação real da tela do produtor/projetista (dados pessoais anonimizados)"
              onZoom={onZoom}
              aspectClass="aspect-[16/9]"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 06: VALIDAÇÃO DOS DOCUMENTOS RECEBIDOS (VÍDEO REAL) ─────────── */
export function SlideDocValidation({
  metrics,
  onZoom,
}: {
  metrics: PitchMetrics;
  onZoom: (payload: MediaZoomPayload) => void;
}) {
  const { total, approved, rejected, pending } = metrics.docAudit;
  const approvedPct = total > 0 ? ((approved / total) * 100).toFixed(1).replace(".", ",") : "0";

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
            index="06"
            act="Validação dos Documentos Recebidos"
            title={
              <>
                Conferência item a item —{" "}
                <span style={{ color: BNB.red }}>{formatInt(rejected)} erros barrados antes da Central</span>
              </>
            }
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Real Video + Modal Proof */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EXEC_EASE }}
            className="lg:col-span-7 space-y-2.5"
          >
            <BrowserFrame
              src="/pitch/screen-validacao-doc.jpg"
              videoSrc="/pitch/video-validacao-doc.webm"
              alt="Uso Real: Validação dos Documentos Recebidos"
              urlLabel="supergestao / documentacao"
              caption="Gravação real da fila de conferência e validação documental da equipe"
              onZoom={onZoom}
              aspectClass="aspect-[16/9]"
            />
          </motion.div>

          {/* Right Audit Metrics & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EXEC_EASE }}
            className="lg:col-span-5 space-y-3"
          >
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-[#E6E6E6] bg-white p-3 border-t-4 border-t-[#07A684] shadow-sm">
                <p className="text-[9px] font-black uppercase text-[#07A684]">Aprovados</p>
                <p className="mt-1 text-lg font-black text-[#2B2B2B] tabular-nums">{formatInt(approved)}</p>
                <p className="text-[10px] text-[#646464]">{approvedPct}%</p>
              </div>
              <div className="rounded-xl border border-[#E6E6E6] bg-white p-3 border-t-4 border-t-[#A6193C] shadow-sm">
                <p className="text-[9px] font-black uppercase text-[#A6193C]">Barrados</p>
                <p className="mt-1 text-lg font-black text-[#2B2B2B] tabular-nums">{formatInt(rejected)}</p>
                <p className="text-[10px] text-[#646464]">Pré-Central</p>
              </div>
              <div className="rounded-xl border border-[#E6E6E6] bg-white p-3 border-t-4 border-t-[#F68B1F] shadow-sm">
                <p className="text-[9px] font-black uppercase text-[#C96A0D]">Em Fila</p>
                <p className="mt-1 text-lg font-black text-[#2B2B2B] tabular-nums">{formatInt(pending)}</p>
                <p className="text-[10px] text-[#646464]">Revisão</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E6E6E6] bg-white p-4 space-y-2.5 shadow-sm">
              <p className="text-xs font-black uppercase tracking-wider text-[#A6193C] flex items-center gap-1.5">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Como funciona a validação na prática
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#2B2B2B]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#07A684] shrink-0 mt-0.5" />
                  <span>Visualiza cada PDF/imagem na própria tela sem baixar pasta por pasta.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldAlert className="h-4 w-4 text-[#A6193C] shrink-0 mt-0.5" />
                  <span>Reprova com motivo claro — produtor reenvia só o item errado pelo mesmo link.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0996B6] shrink-0 mt-0.5" />
                  <span>A Central só recebe o pacote completo quando a conformidade está validada.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-[#FFE6CB]/65 border-l-4 border-[#F68B1F] px-4 py-2.5 text-xs text-[#4A2504]">
              <strong>Total auditado:</strong> {formatInt(total)} arquivos digitais com trilha de aprovação.
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
