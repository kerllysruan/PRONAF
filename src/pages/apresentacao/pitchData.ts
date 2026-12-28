import { supabase } from "@/integrations/supabase/client";
import type {
  PitchMetrics,
  PitchSlideMeta,
  StatusBreakdownItem,
  ProgramBreakdownItem,
  MonthlyTrendItem,
} from "./types";

const MONTH_SHORT_PT: Record<string, string> = {
  "01": "Jan",
  "02": "Fev",
  "03": "Mar",
  "04": "Abr",
  "05": "Mai",
  "06": "Jun",
  "07": "Jul",
  "08": "Ago",
  "09": "Set",
  "10": "Out",
  "11": "Nov",
  "12": "Dez",
};

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCompactBRL(value: number): string {
  if (value >= 1_000_000_000) {
    return `R$ ${(value / 1_000_000_000).toFixed(2).replace(".", ",")} bi`;
  }
  if (value >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toFixed(2).replace(".", ",")} mi`;
  }
  if (value >= 1_000) {
    return `R$ ${(value / 1_000).toFixed(0)} mil`;
  }
  return formatBRL(value);
}

export function formatInt(value: number): string {
  return new Intl.NumberFormat("pt-BR").format(Math.round(value));
}

export function formatMonthLabel(ym: string): string {
  const [year, month] = ym.split("-");
  const m = MONTH_SHORT_PT[month] || month;
  return year ? `${m}/${year.slice(2)}` : m;
}

/**
 * Snapshot verificado com agregados reais da base de produção (sem qualquer dado pessoal / PII).
 * Atualizado diretamente das tabelas agregadas em 21/12/2026.
 */
export const VERIFIED_SNAPSHOT_METRICS: PitchMetrics = {
  source: "snapshot",
  updatedAt: "2026-11-03",
  totalProposals: 385,
  totalVolume: 22166453.64,
  averageTicket: 57575.2,
  concludedQty: 89,
  concludedVolume: 5022826.32,
  authorizedCentralQty: 104,
  authorizedCentralVolume: 5490599.58,
  sentCentralQty: 24,
  sentCentralVolume: 2233085.97,
  awaitingInterviewQty: 108,
  awaitingInterviewVolume: 5365800.0,
  restrictionQty: 21,
  restrictionVolume: 1290816.72,
  agenciesCount: 2,
  municipalitiesCount: 50,
  activeProjetistasCount: 21,
  internalProfilesCount: 12,
  inversoesRefCount: 182,
  docAudit: {
    total: 2685,
    approved: 1979,
    pending: 408,
    rejected: 298,
    tokensIssued: 316,
  },
  byStatus: [
    { status: "AGUARDANDO ENTREVISTA", label: "Aguard. Entrevista", qty: 108, value: 5365800.0, color: "#F68B1F" },
    { status: "AUTORIZADO ENVIO CENTRAL", label: "Autorizado Central", qty: 104, value: 5490599.58, color: "#0996B6" },
    { status: "CONCLUÍDO", label: "Concluído", qty: 89, value: 5022826.32, color: "#07A684" },
    { status: "DOCUMENTAÇÃO PENDENTE", label: "Doc. Pendente", qty: 28, value: 1941658.83, color: "#BA2172" },
    { status: "ENVIADO PARA CENTRAL", label: "Enviado Central", qty: 24, value: 2233085.97, color: "#1B7A96" },
    { status: "RESTRIÇÃO", label: "Restrição Precoce", qty: 21, value: 1290816.72, color: "#A6193C" },
    { status: "OUTROS", label: "Em Análise / Doc. OK", qty: 11, value: 821666.22, color: "#646464" },
  ],
  byProgram: [
    { program: "PRONAF A", shortLabel: "PRONAF A (699/368)", qty: 354, value: 18395150.43, pct: 83.0 },
    { program: "PRONAF MAIS ALIMENTOS (434)", shortLabel: "Mais Alimentos (434)", qty: 20, value: 2244553.39, pct: 10.1 },
    { program: "PRONAF COMUM (433)", shortLabel: "PRONAF Comum (433)", qty: 5, value: 942238.38, pct: 4.3 },
    { program: "RURAL (226)", shortLabel: "Rural (226)", qty: 5, value: 534511.44, pct: 2.4 },
    { program: "OUTROS", shortLabel: "Não informado", qty: 1, value: 50000.0, pct: 0.2 },
  ],
  monthlyTrend: [
    { month: "2026-04", label: "Abr/26", qty: 158, value: 8623223.49, cumulativeValue: 8623223.49 },
    { month: "2026-05", label: "Mai/26", qty: 59, value: 3025156.47, cumulativeValue: 11648379.96 },
    { month: "2026-06", label: "Jun/26", qty: 16, value: 1056148.08, cumulativeValue: 12704528.04 },
    { month: "2026-07", label: "Jul/26", qty: 16, value: 883862.0, cumulativeValue: 13588390.04 },
    { month: "2026-08", label: "Ago/26", qty: 86, value: 4355039.9, cumulativeValue: 17943429.94 },
    { month: "2026-09", label: "Set/26", qty: 44, value: 3914023.7, cumulativeValue: 21857453.64 },
    { month: "2026-10", label: "Out/26", qty: 1, value: 50000.0, cumulativeValue: 21907453.64 },
    { month: "2026-11", label: "Nov/26", qty: 5, value: 259000.0, cumulativeValue: 22166453.64 },
  ],
  byAgency: [
    { name: "Governador Nunes Freire", qty: 320, value: 17244925.94 },
    { name: "Santa Inês", qty: 65, value: 4921527.7 },
  ],
  topMunicipalities: [
    { name: "Gov. Nunes Freire", qty: 113, value: 6011304.77 },
    { name: "Centro do Guilherme", qty: 44, value: 2239960.0 },
    { name: "Santa Inês", qty: 42, value: 2879809.04 },
    { name: "Centro Novo do MA", qty: 22, value: 1107899.99 },
    { name: "Presidente Médici", qty: 16, value: 813940.0 },
    { name: "Junco do Maranhão", qty: 13, value: 851650.76 },
  ],
};

function normalizeStatusBucket(raw: string): { key: string; label: string; color: string } {
  const s = (raw || "").trim().toUpperCase();
  if (s === "CONCLUÍDO" || s === "CONCLUIDO" || s === "CONTRATADO") {
    return { key: "CONCLUÍDO", label: "Concluído", color: "#07A684" };
  }
  if (s.includes("AUTORIZADO ENVIO")) {
    return { key: "AUTORIZADO ENVIO CENTRAL", label: "Autorizado Central", color: "#0996B6" };
  }
  if (s === "ENVIADO PARA CENTRAL") {
    return { key: "ENVIADO PARA CENTRAL", label: "Enviado Central", color: "#1B7A96" };
  }
  if (s === "AGUARDANDO ENTREVISTA") {
    return { key: "AGUARDANDO ENTREVISTA", label: "Aguard. Entrevista", color: "#F68B1F" };
  }
  if (s.includes("RESTRI")) {
    return { key: "RESTRIÇÃO", label: "Restrição Precoce", color: "#A6193C" };
  }
  if (s.includes("DOCUMENTA") && s.includes("PEND")) {
    return { key: "DOCUMENTAÇÃO PENDENTE", label: "Doc. Pendente", color: "#BA2172" };
  }
  return { key: "OUTROS", label: "Em Análise / Doc. OK", color: "#646464" };
}

function normalizeProgramBucket(raw: string): { key: string; shortLabel: string } {
  const p = (raw || "").trim().toUpperCase();
  if (p.includes("PRONAF A") || p === "PRONAF A 699") {
    return { key: "PRONAF A", shortLabel: "PRONAF A (699/368)" };
  }
  if (p.includes("MAIS ALIMENTOS") || p.includes("434")) {
    return { key: "PRONAF MAIS ALIMENTOS (434)", shortLabel: "Mais Alimentos (434)" };
  }
  if (p.includes("COMUM") || p.includes("433")) {
    return { key: "PRONAF COMUM (433)", shortLabel: "PRONAF Comum (433)" };
  }
  if (p.includes("RURAL") || p.includes("226")) {
    return { key: "RURAL (226)", shortLabel: "Rural (226)" };
  }
  return { key: "OUTROS", shortLabel: "Não informado" };
}

interface RawStockAggregateRow {
  status: string | null;
  credit_program: string | null;
  estimated_value: number | null;
  municipio: string | null;
  created_at: string | null;
  agency_id: string | null;
}

export function aggregatePitchMetrics(
  stockRows: RawStockAggregateRow[],
  agencyMap: Record<string, string>,
  extras: {
    agenciesCount: number;
    activeProjetistasCount: number;
    internalProfilesCount: number;
    inversoesRefCount: number;
    docTotal: number;
    docApproved: number;
    docPending: number;
    docRejected: number;
    tokensIssued: number;
  }
): PitchMetrics {
  const totalProposals = stockRows.length;
  let totalVolume = 0;

  const statusMap = new Map<string, StatusBreakdownItem>();
  const programMap = new Map<string, { program: string; shortLabel: string; qty: number; value: number }>();
  const monthMap = new Map<string, { qty: number; value: number }>();
  const agencyAgg = new Map<string, { name: string; qty: number; value: number }>();
  const munMap = new Map<string, { name: string; qty: number; value: number }>();
  const distinctMuns = new Set<string>();
  let latestDate = "";

  for (const row of stockRows) {
    const val = Number(row.estimated_value) || 0;
    totalVolume += val;

    if (row.created_at && row.created_at.slice(0, 10) > latestDate) {
      latestDate = row.created_at.slice(0, 10);
    }

    const st = normalizeStatusBucket(row.status || "");
    const existingSt = statusMap.get(st.key) || {
      status: st.key,
      label: st.label,
      qty: 0,
      value: 0,
      color: st.color,
    };
    existingSt.qty += 1;
    existingSt.value += val;
    statusMap.set(st.key, existingSt);

    const pg = normalizeProgramBucket(row.credit_program || "");
    const existingPg = programMap.get(pg.key) || {
      program: pg.key,
      shortLabel: pg.shortLabel,
      qty: 0,
      value: 0,
    };
    existingPg.qty += 1;
    existingPg.value += val;
    programMap.set(pg.key, existingPg);

    if (row.created_at && row.created_at.length >= 7) {
      const ym = row.created_at.slice(0, 7);
      const exM = monthMap.get(ym) || { qty: 0, value: 0 };
      exM.qty += 1;
      exM.value += val;
      monthMap.set(ym, exM);
    }

    const agName = (row.agency_id && agencyMap[row.agency_id]) || "Outras";
    const exAg = agencyAgg.get(agName) || { name: agName, qty: 0, value: 0 };
    exAg.qty += 1;
    exAg.value += val;
    agencyAgg.set(agName, exAg);

    const rawMun = (row.municipio || "").trim();
    if (rawMun) {
      const normMun = rawMun.toUpperCase().replace("PRESISDENTE", "PRESIDENTE");
      distinctMuns.add(normMun);
      const displayMun = normMun
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .replace(/\bDo\b/g, "do")
        .replace(/\bDa\b/g, "da")
        .replace(/\bDe\b/g, "de")
        .replace(/\bMa\b/g, "MA");
      const exMun = munMap.get(normMun) || { name: displayMun, qty: 0, value: 0 };
      exMun.qty += 1;
      exMun.value += val;
      munMap.set(normMun, exMun);
    }
  }

  const byStatus = Array.from(statusMap.values()).sort((a, b) => b.qty - a.qty);
  const byProgram: ProgramBreakdownItem[] = Array.from(programMap.values())
    .sort((a, b) => b.value - a.value)
    .map((item) => ({
      ...item,
      pct: totalVolume > 0 ? Number(((item.value / totalVolume) * 100).toFixed(1)) : 0,
    }));

  let running = 0;
  const monthlyTrend: MonthlyTrendItem[] = Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, v]) => {
      running += v.value;
      return {
        month,
        label: formatMonthLabel(month),
        qty: v.qty,
        value: Number(v.value.toFixed(2)),
        cumulativeValue: Number(running.toFixed(2)),
      };
    });

  const getSt = (key: string) => statusMap.get(key) || { qty: 0, value: 0 };

  return {
    source: "live",
    updatedAt: latestDate || new Date().toISOString().slice(0, 10),
    totalProposals,
    totalVolume: Number(totalVolume.toFixed(2)),
    averageTicket: totalProposals > 0 ? Number((totalVolume / totalProposals).toFixed(2)) : 0,
    concludedQty: getSt("CONCLUÍDO").qty,
    concludedVolume: Number(getSt("CONCLUÍDO").value.toFixed(2)),
    authorizedCentralQty: getSt("AUTORIZADO ENVIO CENTRAL").qty,
    authorizedCentralVolume: Number(getSt("AUTORIZADO ENVIO CENTRAL").value.toFixed(2)),
    sentCentralQty: getSt("ENVIADO PARA CENTRAL").qty,
    sentCentralVolume: Number(getSt("ENVIADO PARA CENTRAL").value.toFixed(2)),
    awaitingInterviewQty: getSt("AGUARDANDO ENTREVISTA").qty,
    awaitingInterviewVolume: Number(getSt("AGUARDANDO ENTREVISTA").value.toFixed(2)),
    restrictionQty: getSt("RESTRIÇÃO").qty,
    restrictionVolume: Number(getSt("RESTRIÇÃO").value.toFixed(2)),
    agenciesCount: extras.agenciesCount,
    municipalitiesCount: distinctMuns.size || VERIFIED_SNAPSHOT_METRICS.municipalitiesCount,
    activeProjetistasCount: extras.activeProjetistasCount,
    internalProfilesCount: extras.internalProfilesCount,
    inversoesRefCount: extras.inversoesRefCount,
    docAudit: {
      total: extras.docTotal,
      approved: extras.docApproved,
      pending: extras.docPending,
      rejected: extras.docRejected,
      tokensIssued: extras.tokensIssued,
    },
    byStatus,
    byProgram,
    monthlyTrend,
    byAgency: Array.from(agencyAgg.values()).sort((a, b) => b.value - a.value),
    topMunicipalities: Array.from(munMap.values())
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 6),
  };
}

/**
 * Busca exclusivamente campos agregáveis (sem nome/CPF/e-mail) do Supabase para alimentar o pitch ao vivo.
 */
export async function fetchLivePitchMetrics(): Promise<PitchMetrics> {
  try {
    const [
      stockRes,
      agenciesRes,
      projetistasCountRes,
      profilesCountRes,
      inversoesCountRes,
      docApprovedRes,
      docPendingRes,
      docRejectedRes,
      tokensCountRes,
    ] = await Promise.all([
      supabase
        .from("stock_proposals")
        .select("status,credit_program,estimated_value,municipio,created_at,agency_id"),
      supabase.from("agencies").select("id,name"),
      supabase.from("projetistas").select("id", { count: "exact", head: true }).eq("status", "ativo"),
      supabase.from("profiles").select("id", { count: "exact", head: true }),
      supabase.from("inversoes_referencia").select("id", { count: "exact", head: true }),
      supabase.from("documentation_files").select("id", { count: "exact", head: true }).eq("status", "aprovado"),
      supabase.from("documentation_files").select("id", { count: "exact", head: true }).eq("status", "pendente"),
      supabase.from("documentation_files").select("id", { count: "exact", head: true }).eq("status", "reprovado"),
      supabase.from("documentation_tokens").select("id", { count: "exact", head: true }),
    ]);

    if (stockRes.error || !stockRes.data || stockRes.data.length === 0) {
      return VERIFIED_SNAPSHOT_METRICS;
    }

    const agencyMap: Record<string, string> = {};
    for (const ag of agenciesRes.data || []) {
      agencyMap[ag.id] = ag.name;
    }

    const docApproved = docApprovedRes.count ?? VERIFIED_SNAPSHOT_METRICS.docAudit.approved;
    const docPending = docPendingRes.count ?? VERIFIED_SNAPSHOT_METRICS.docAudit.pending;
    const docRejected = docRejectedRes.count ?? VERIFIED_SNAPSHOT_METRICS.docAudit.rejected;

    return aggregatePitchMetrics(stockRes.data as RawStockAggregateRow[], agencyMap, {
      agenciesCount: agenciesRes.data?.length || VERIFIED_SNAPSHOT_METRICS.agenciesCount,
      activeProjetistasCount: projetistasCountRes.count ?? VERIFIED_SNAPSHOT_METRICS.activeProjetistasCount,
      internalProfilesCount: profilesCountRes.count ?? VERIFIED_SNAPSHOT_METRICS.internalProfilesCount,
      inversoesRefCount: inversoesCountRes.count ?? VERIFIED_SNAPSHOT_METRICS.inversoesRefCount,
      docTotal: docApproved + docPending + docRejected,
      docApproved,
      docPending,
      docRejected,
      tokensIssued: tokensCountRes.count ?? VERIFIED_SNAPSHOT_METRICS.docAudit.tokensIssued,
    });
  } catch {
    return VERIFIED_SNAPSHOT_METRICS;
  }
}

export function calculateScaleProjection(
  agencies: number,
  metrics: PitchMetrics
): {
  projectedProposals: number;
  projectedVolume: number;
  projectedDocs: number;
  projectedProjetistas: number;
  perAgencyVolume: number;
  perAgencyProposals: number;
} {
  const baseAgencies = Math.max(1, metrics.agenciesCount);
  const perAgencyProposals = metrics.totalProposals / baseAgencies;
  const perAgencyVolume = metrics.totalVolume / baseAgencies;
  const perAgencyDocs = metrics.docAudit.total / baseAgencies;
  const perAgencyProjetistas = metrics.activeProjetistasCount / baseAgencies;

  return {
    projectedProposals: Math.round(perAgencyProposals * agencies),
    projectedVolume: perAgencyVolume * agencies,
    projectedDocs: Math.round(perAgencyDocs * agencies),
    projectedProjetistas: Math.round(perAgencyProjetistas * agencies),
    perAgencyVolume,
    perAgencyProposals,
  };
}

export const PITCH_SLIDES_META: PitchSlideMeta[] = [
  {
    id: "abertura",
    number: 1,
    act: "Abertura",
    title: "SuperGestão PRONAF — Autorização de Implantação",
    timeRange: "0:00 – 0:25",
    targetSeconds: 25,
    headlineScript:
      "Senhores diretores, em 5 minutos vou mostrar as funcionalidades e benefícios de uma plataforma já validada com R$ 22 milhões em operação — e pedir autorização para implantar a Fase 1.",
    talkingPoints: [
      "Abrir direto no propósito: autorizar implantação, sem rodeios.",
      "Destacar os 3 números reais nos primeiros 15s: carteira, propostas e municípios.",
      "Tom executivo e seguro: funcionalidade concreta, benefício mensurável.",
    ],
    transitionHook: "Primeiro: o que perdemos hoje sem essas funcionalidades na ponta.",
    executiveQuestion: "Qual o custo de mais um mês sem padronização na entrada da Central?",
  },
  {
    id: "desafio",
    number: 2,
    act: "O Custo de Não Agir",
    title: "Cada Mês sem Padrão Custa Tempo e Fila",
    timeRange: "0:25 – 0:50",
    targetSeconds: 25,
    headlineScript:
      "Entre a entrevista e o recurso na conta há quatro gargalos que tiram velocidade da agência e incham a fila da Central — todos resolvidos pela nossa plataforma.",
    talkingPoints: [
      "Planilhas soltas → quebra de macros e versões duplicadas.",
      "Documentos sem pré-validação → devoluções na Central.",
      "Crítica técnica tardia (F3/F4) e gestão no retrovisor.",
    ],
    transitionHook: "Veja como cada funcionalidade fecha um desses gargalos sem romper o fluxo atual.",
    executiveQuestion: "Quantas horas por semana a agência perde corrigindo erros evitáveis?",
  },
  {
    id: "solucao",
    number: 3,
    act: "Funcionalidades & Fluxo",
    title: "Preserva o .xlsm Oficial e Blinda a Esteira",
    timeRange: "0:50 – 1:20",
    targetSeconds: 30,
    headlineScript:
      "São 6 módulos integrados com um benefício central: implantação sem ruptura. Mantemos o .xlsm oficial intacto e entregamos cada proposta limpa, criticada e rastreável.",
    talkingPoints: [
      "Conectar cada etapa ao benefício: credenciamento (qualidade), PRONAF A2 (agilidade), crítica (risco), token (zero-papel), Central (SLA), painel (controle).",
      "Curva de adoção curta porque não exige trocar sistemas core do BNB.",
    ],
    transitionHook: "E isso não é teoria — já gera resultado real em duas agências.",
    executiveQuestion: "Quanto mais rápido implantamos quando não há ruptura de TI?",
  },
  {
    id: "tracao",
    number: 4,
    act: "Benefício Provado",
    title: "Validado em Campo: R$ 22,17 mi em 2 Agências",
    timeRange: "1:20 – 1:50",
    targetSeconds: 30,
    headlineScript:
      "Estes números vêm ao vivo do banco de produção: R$ 22,17 milhões em gestão ativa, 385 propostas e cobertura em 48 municípios do Maranhão.",
    talkingPoints: [
      "Enfatizar prova real: não é maquete nem protótipo.",
      "83% do volume em PRONAF A — aderência exata ao foco estratégico do BNB.",
    ],
    transitionHook: "Agora olhem rapidamente os 3 principais módulos que geram esse benefício.",
    executiveQuestion: "Qual o ganho de replicar esse resultado na regional inteira?",
  },
  {
    id: "demo-dashboard",
    number: 5,
    act: "Dashboard & Controle",
    title: "Agência e Superintendência Vendo o Mesmo Número",
    timeRange: "1:50 – 2:20",
    targetSeconds: 30,
    headlineScript:
      "Funcionalidade: Central de Comando em tempo real. Benefício: zero planilha paralela de segunda-feira — filtros por agência, programa, mês e relatório PDF pronto para comitê.",
    talkingPoints: [
      "Mostrar tela real do Dashboard (clique para ampliar se perguntarem).",
      "Benefício direto para a Diretoria: previsibilidade do estoque e cobrança justa de SLA.",
    ],
    transitionHook: "Na origem da proposta está o nosso maior diferencial técnico.",
    executiveQuestion: "Quanto tempo gerencial recuperamos já na primeira semana?",
  },
  {
    id: "demo-pronaf-a2",
    number: 6,
    act: "PRONAF A2 & Crítica",
    title: "27 Regras Normativas e 2.001 Municípios Calibrados",
    timeRange: "2:20 – 2:55",
    targetSeconds: 35,
    headlineScript:
      "Funcionalidade: PRONAF A2 Digital com motor normativo BNB. Benefício: exporta o .xlsm com macros intactas, critica F3/F4 automaticamente, gera parecer PDF e mantém dados pessoais só no navegador (LGPD).",
    talkingPoints: [
      "27 regras normativas universais, tetos VMIC (11 UFs), 2.001 municípios com suporte forrageiro (F4) e 1.875 BNB (F1).",
      "Edição cirúrgica de XML via JSZip: zero erro de macro VBA.",
      "LGPD por arquitetura: CPF, nomes e renda não trafegam para servidor.",
    ],
    transitionHook: "Proposta tecnicamente pronta — agora veja como blindamos papel e certidões.",
    executiveQuestion: "Como padronizar rigor técnico sem atrasar o projetista?",
  },
  {
    id: "demo-documentacao",
    number: 7,
    act: "Zero-Papel & Risco",
    title: "2.685 Documentos Auditados Antes da Central",
    timeRange: "2:55 – 3:25",
    targetSeconds: 30,
    headlineScript:
      "Funcionalidade: envio por token seguro + Automatizador de Certidões. Benefício: 2.685 arquivos auditados e 298 erros barrados na agência antes de travar a Central.",
    talkingPoints: [
      "Produtor envia pelo celular sem login (316 tokens emitidos).",
      "73,7% aprovados com trilha completa de auditoria — benefício direto para Compliance.",
    ],
    transitionHook: "E os projetistas externos? Eles adotam porque também ganham tempo.",
    executiveQuestion: "Quanto retrabalho poupamos barrando 298 erros antes da fila?",
  },
  {
    id: "ecossistema",
    number: 8,
    act: "Ecossistema & RBAC",
    title: "21 Projetistas na Regra e Governança Pronta",
    timeRange: "3:25 – 3:50",
    targetSeconds: 25,
    headlineScript:
      "Funcionalidade: portal de projetistas credenciados e RBAC multi-agência. Benefício: 21 projetistas operando no padrão e R$ 1,29 milhão em restrições detectadas cedo.",
    talkingPoints: [
      "Isolamento por agência, papéis granulares e auto-logout em 30 minutos.",
      "Prova de adoção: quem usa na ponta já validou o fluxo.",
    ],
    transitionHook: "Agora o número que transforma funcionalidade em decisão executiva.",
    executiveQuestion: "O que impede replicar essa governança para mais 8 agências agora?",
  },
  {
    id: "impacto-escala",
    number: 9,
    act: "Business Case",
    title: "Autorizar 10 Agências Destrava Escala Real",
    timeRange: "3:50 – 4:25",
    targetSeconds: 35,
    headlineScript:
      "Simulação linear direta pela média real das 2 agências piloto: autorizar 10 agências representa ~R$ 111 milhões sob o mesmo padrão de qualidade e controle.",
    talkingPoints: [
      "Deixar claro: estimativa linear transparente, sem prometer ganho mágico.",
      "Mover o slider se algum diretor pedir 25, 50 ou 100 agências.",
    ],
    transitionHook: "Por isso nossa proposta é simples, segura e mensurável.",
    executiveQuestion: "Quantas agências queremos operando nesse padrão no próximo ciclo?",
  },
  {
    id: "proximos-passos",
    number: 10,
    act: "Autorização",
    title: "Decisão: Autorizar Implantação — Fase 1",
    timeRange: "4:25 – 5:00",
    targetSeconds: 35,
    headlineScript:
      "Senhores diretores, fecho com um pedido objetivo: autorizar a implantação oficial da Fase 1 — de 2 para 10 agências — com operação paralela de baixo risco e revisão executiva em 30 dias.",
    talkingPoints: [
      "Garantias: baixo risco, início imediato e meta mensurável em 30/90/180 dias.",
      "Encerrar com silêncio confiante após a pergunta de deliberação.",
    ],
    transitionHook: "Podemos aprovar o início da Fase 1 e definir o ponto focal técnico nesta semana?",
    executiveQuestion: "Podemos autorizar a Fase 1 (10 agências) com revisão em 30 dias?",
  },
];
