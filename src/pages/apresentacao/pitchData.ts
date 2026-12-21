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
    { status: "AGUARDANDO ENTREVISTA", label: "Aguard. Entrevista", qty: 108, value: 5365800.0, color: "#f59e0b" },
    { status: "AUTORIZADO ENVIO CENTRAL", label: "Autorizado Central", qty: 104, value: 5490599.58, color: "#38bdf8" },
    { status: "CONCLUÍDO", label: "Concluído", qty: 89, value: 5022826.32, color: "#10b981" },
    { status: "DOCUMENTAÇÃO PENDENTE", label: "Doc. Pendente", qty: 28, value: 1941658.83, color: "#a78bfa" },
    { status: "ENVIADO PARA CENTRAL", label: "Enviado Central", qty: 24, value: 2233085.97, color: "#2dd4bf" },
    { status: "RESTRIÇÃO", label: "Restrição Precoce", qty: 21, value: 1290816.72, color: "#f43f5e" },
    { status: "OUTROS", label: "Em Análise / Doc. OK", qty: 11, value: 821666.22, color: "#94a3b8" },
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
    return { key: "CONCLUÍDO", label: "Concluído", color: "#10b981" };
  }
  if (s.includes("AUTORIZADO ENVIO")) {
    return { key: "AUTORIZADO ENVIO CENTRAL", label: "Autorizado Central", color: "#38bdf8" };
  }
  if (s === "ENVIADO PARA CENTRAL") {
    return { key: "ENVIADO PARA CENTRAL", label: "Enviado Central", color: "#2dd4bf" };
  }
  if (s === "AGUARDANDO ENTREVISTA") {
    return { key: "AGUARDANDO ENTREVISTA", label: "Aguard. Entrevista", color: "#f59e0b" };
  }
  if (s.includes("RESTRI")) {
    return { key: "RESTRIÇÃO", label: "Restrição Precoce", color: "#f43f5e" };
  }
  if (s.includes("DOCUMENTA") && s.includes("PEND")) {
    return { key: "DOCUMENTAÇÃO PENDENTE", label: "Doc. Pendente", color: "#a78bfa" };
  }
  return { key: "OUTROS", label: "Em Análise / Doc. OK", color: "#94a3b8" };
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
    title: "SuperGestão PRONAF",
    timeRange: "0:00 – 0:45",
    targetSeconds: 45,
    headlineScript:
      "Senhores diretores, hoje não vou mostrar uma ideia. Vou mostrar uma plataforma que já gerencia R$ 22 milhões em crédito rural no Banco do Nordeste — e que pode multiplicar a velocidade da nossa rede.",
    talkingPoints: [
      "Cumprimentar a Diretoria Executiva e contextualizar a missão do BNB na agricultura familiar.",
      "Ancorar os 3 números reais logo nos primeiros 20 segundos: carteira, propostas e municípios.",
      "Deixar claro o objetivo dos 10 minutos: decidir o próximo passo de escala regional.",
    ],
    transitionHook: "Antes de falar da plataforma, vamos olhar onde o tempo e o dinheiro escapam hoje na ponta.",
    executiveQuestion: "Quanto crédito deixamos de contratar este ano apenas por atrito operacional?",
  },
  {
    id: "desafio",
    number: 2,
    act: "O Desafio",
    title: "Onde o Crédito Rural Perde Velocidade",
    timeRange: "0:45 – 1:45",
    targetSeconds: 60,
    headlineScript:
      "Entre a intenção do produtor e o recurso na conta existem quatro vazamentos invisíveis que custam SLA na agência e sobrecarregam a Central.",
    talkingPoints: [
      "Planilhas desconectadas e risco de erro manual em macros e fórmulas críticas.",
      "Devoluções na Central por documentação incompleta ou fora do padrão.",
      "Falta de crítica técnica padronizada antes do envio (rebanho projetado e suporte forrageiro).",
      "Baixa visibilidade consolidada do estoque para gestão regional em tempo real.",
    ],
    transitionHook: "Foi exatamente para fechar esses quatro gargalos, sem trocar o fluxo que o BNB já confia, que nasceu o SuperGestão PRONAF.",
    executiveQuestion: "Quantas vezes a mesma proposta volta da Central antes de ser contratada?",
  },
  {
    id: "solucao",
    number: 3,
    act: "A Solução",
    title: "Uma Plataforma Única, Ponta a Ponta",
    timeRange: "1:45 – 2:30",
    targetSeconds: 45,
    headlineScript:
      "Construímos uma esteira digital completa: do credenciamento do projetista até a proposta pronta, auditada e rastreável para a Central do BNB.",
    talkingPoints: [
      "6 etapas integradas em uma única interface institucional.",
      "Não substitui os sistemas core do banco — alimenta-os com propostas limpas, criticadas e completas.",
      "Compatibilidade nativa com o arquivo .xlsm oficial preservando 100% das macros e botões.",
    ],
    transitionHook: "Promessa qualquer slide faz. Vamos aos números reais que já estão rodando hoje em produção.",
    executiveQuestion: "E se cada agência recebesse a proposta já pré-auditada antes da entrevista?",
  },
  {
    id: "tracao",
    number: 4,
    act: "Tração Real",
    title: "Não é Conceito. Já Opera em Produção.",
    timeRange: "2:30 – 3:30",
    targetSeconds: 60,
    headlineScript:
      "Estes dados são puxados ao vivo da base de operação em duas agências do Maranhão: Governador Nunes Freire e Santa Inês.",
    talkingPoints: [
      "Destacar o volume total sob gestão (R$ 22,17 mi) e 385 propostas ativas em 50 municípios.",
      "Mostrar a predominância de PRONAF A (83% do volume), seguido por Mais Alimentos (434).",
      "Explicar o pico de abril (migração inicial da carteira) e a retomada forte em agosto/setembro.",
    ],
    transitionHook: "Agora quero mostrar rapidamente como a diretoria enxerga isso na tela — sem planilhas soltas.",
    executiveQuestion: "Qual seria o impacto se tivéssemos essa mesma clareza em cada superintendência?",
  },
  {
    id: "demo-dashboard",
    number: 5,
    act: "Plataforma",
    title: "Controle Executivo em Tempo Real",
    timeRange: "3:30 – 4:30",
    targetSeconds: 60,
    headlineScript:
      "Esta é a tela real de gestão. Clique na imagem se quiser ampliar — o gerente e a diretoria enxergam cada etapa do funil, por agência, por programa e por projetista.",
    talkingPoints: [
      "Screenshot real capturado diretamente do módulo Dashboard da plataforma.",
      "Filtros instantâneos por mês, ano, agência e programa de crédito.",
      "Exportação de relatório executivo em PDF pronto para comitês e reuniões gerenciais.",
    ],
    transitionHook: "Mas o verdadeiro diferencial competitivo está no motor técnico que prepara a proposta antes de ela virar fila.",
    executiveQuestion: "Quanto tempo o gerente economiza toda segunda-feira deixando de consolidar planilhas?",
  },
  {
    id: "demo-pronaf-a2",
    number: 6,
    act: "Motor Técnico",
    title: "PRONAF A2 Digital & Crítica Automática",
    timeRange: "4:30 – 5:30",
    targetSeconds: 60,
    headlineScript:
      "Substituímos a digitação arriscada em planilha por um assistente validado que exporta o próprio .xlsm oficial com as macros intactas — e ainda emite parecer técnico de conformidade.",
    talkingPoints: [
      "Edição cirúrgica do XML interno via JSZip: zero perda de macros VBA, fórmulas ou botões.",
      "182 inversões técnicas parametrizadas no módulo de Parâmetros Técnicos.",
      "Cálculo automático de rebanho projetado (F3) e suporte forrageiro (F4) com PDF de conformidade.",
      "Privacidade por arquitetura (LGPD): dados pessoais do PRONAF A2 processados só no navegador.",
    ],
    transitionHook: "Com a proposta tecnicamente blindada, atacamos o segundo maior gargalo do crédito rural: papel e certidões.",
    executiveQuestion: "Como evitar erro humano sem obrigar o projetista a reaprender o sistema legado?",
  },
  {
    id: "demo-documentacao",
    number: 7,
    act: "Risco & Compliance",
    title: "Esteira Documental Zero-Papel",
    timeRange: "5:30 – 6:30",
    targetSeconds: 60,
    headlineScript:
      "Já auditamos 2.685 arquivos digitais dentro da plataforma. O produtor envia pelo celular via link seguro por token, sem criar senha nem ir à agência entregar cópia.",
    talkingPoints: [
      "73,7% dos documentos já aprovados (1.979) com rastreabilidade completa de quem revisou.",
      "11,1% (298) reprovados com motivo claro para correção imediata — antes de travar na Central.",
      "316 tokens únicos emitidos + módulo dedicado de Automatizador de Certidões.",
    ],
    transitionHook: "Tudo isso funciona porque o ecossistema externo — os projetistas — também trabalha dentro da mesma regra.",
    executiveQuestion: "Quanto retrabalho evitamos ao barrar 298 documentos ruins antes da mesa da Central?",
  },
  {
    id: "ecossistema",
    number: 8,
    act: "Ecossistema",
    title: "Projetistas, Funil & Governança",
    timeRange: "6:30 – 7:30",
    targetSeconds: 60,
    headlineScript:
      "Hoje 21 projetistas credenciados operam dentro do padrão. E mais: 21 propostas com restrição foram detectadas cedo — R$ 1,29 milhão em retrabalho evitado na fila da Central.",
    talkingPoints: [
      "Portal próprio para auto-cadastro e validação de projetistas pela equipe técnica.",
      "Controle de Acesso (RBAC) granular por usuário, papel e agência.",
      "Visibilidade clara do pipeline: R$ 5,02M concluídos, R$ 5,49M autorizados Central, R$ 2,23M já enviados.",
    ],
    transitionHook: "Agora a pergunta que todo diretor faz: o que isso significa em escala para o Banco do Nordeste?",
    executiveQuestion: "Como transformar nossa rede de projetistas de gargalo em acelerador com governança?",
  },
  {
    id: "impacto-escala",
    number: 9,
    act: "Escala BNB",
    title: "Do Piloto de 2 Agências à Escala da Rede",
    timeRange: "7:30 – 9:00",
    targetSeconds: 90,
    headlineScript:
      "Use o controle abaixo para simular a expansão. Mantendo apenas o ritmo já provado nas 2 agências piloto, veja o volume sob gestão ao expandir para 10, 25 ou 100 agências.",
    talkingPoints: [
      "Reforçar com transparência: a projeção linear é baseada na média REAL das 2 agências em operação hoje.",
      "Destacar os ganhos qualitativos: padronização técnica, compliance auditável, inclusão financeira com rigor.",
      "Convidar um diretor a escolher um número de agências para simular ao vivo.",
    ],
    transitionHook: "Não estamos pedindo um salto no escuro. Estamos propondo uma expansão controlada em três passos.",
    executiveQuestion: "Quantas agências da nossa regional podemos colocar na primeira onda?",
  },
  {
    id: "proximos-passos",
    number: 10,
    act: "Decisão",
    title: "Próximos Passos: 180 Dias para Escala",
    timeRange: "9:00 – 10:00",
    targetSeconds: 60,
    headlineScript:
      "Meu pedido hoje à Diretoria Executiva é objetivo: aprovar uma onda controlada de expansão regional com métricas claras de SLA, taxa de devolução e volume contratado.",
    talkingPoints: [
      "30 dias (Fase 1): Consolidação e expansão de 2 para 10 agências prioritárias no Maranhão.",
      "90 dias (Fase 2): Painel da Superintendência, homologação institucional de segurança e KPIs oficiais.",
      "180 dias (Fase 3): Modelo replicável para expansão na rede Banco do Nordeste.",
      "Fechar com disponibilidade imediata para demonstrar a plataforma ao vivo no botão 'Abrir Plataforma'.",
    ],
    transitionHook: "Obrigado pelo tempo, senhores diretores. Estou à disposição para perguntas — e para abrir qualquer módulo ao vivo.",
    executiveQuestion: "Quem designamos como ponto focal técnico para o piloto das próximas 8 agências?",
  },
];
