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
      "Senhores diretores, em 5 minutos vou mostrar como resolvemos os gargalos das agências e das centrais no crédito rural — com controle de estoque, envio digital e validação de documentos já funcionando na prática.",
    talkingPoints: [
      "Abrir direto no propósito: autorizar a implantação nas agências e centrais.",
      "Ancorar os 3 números reais de operação nos primeiros 15s: R$ 22,17 mi, 385 propostas e 2.685 docs.",
      "Prometer objetividade: problemas reais, benefícios concretos e vídeos reais de uso.",
    ],
    transitionHook: "Vamos direto ao que trava hoje o ritmo das agências e das centrais.",
    executiveQuestion: "Quanto tempo e crédito perdemos por atrito operacional entre agência e Central?",
  },
  {
    id: "problemas",
    number: 2,
    act: "Agências & Centrais",
    title: "Os Problemas Reais que Travam a Esteira",
    timeRange: "0:25 – 1:05",
    targetSeconds: 40,
    headlineScript:
      "O problema não é demanda nem apetite de crédito. É a desconexão entre a ponta e a Central: a agência perde horas cobrando papel e controlando planilha, e a Central recebe dossiês com erro.",
    talkingPoints: [
      "Na Agência: sem controle único de estoque, cobrança manual via WhatsApp/papel e risco em planilhas .xlsm.",
      "Na Central: documentos vencidos ou ilegíveis chegam à fila, erros técnicos F3/F4 aparecem tarde e geram devolução.",
      "Resultado para os dois lados: fila congestionada, retrabalho e SLA estourado.",
    ],
    transitionHook: "Agora vejam os benefícios diretos de colocar tudo em uma única esteira digital.",
    executiveQuestion: "Quantas devoluções da Central poderiam ser evitadas ainda dentro da agência?",
  },
  {
    id: "beneficios",
    number: 3,
    act: "Benefícios & Visão Geral",
    title: "Benefícios Imediatos da Plataforma",
    timeRange: "1:05 – 1:40",
    targetSeconds: 35,
    headlineScript:
      "Sem trocar os sistemas core do banco, a plataforma entrega quatro benefícios no primeiro dia: estoque vivo, envio zero-papel pelo produtor, validação pré-Central e planilha .xlsm intacta.",
    talkingPoints: [
      "Apontar o Dashboard real ao lado: gerente e diretoria veem o mesmo número em tempo real.",
      "Destacar o impacto direto: a Central passa a receber propostas pré-auditadas e completas.",
    ],
    transitionHook: "Vamos ver cada módulo funcionando na prática — começando pelo Controle de Estoque.",
    executiveQuestion: "O que muda quando a agência e a Superintendência olham exatamente o mesmo estoque?",
  },
  {
    id: "controle-estoque",
    number: 4,
    act: "Controle de Estoque",
    title: "Controle Completo de Estoque em Tempo Real",
    timeRange: "1:40 – 2:25",
    targetSeconds: 45,
    headlineScript:
      "Este é o vídeo real do módulo de Estoque em operação: cada proposta tem etapa clara — de Aguardando Entrevista até Autorizado Central, Enviado Central ou Restrição.",
    talkingPoints: [
      "Mostrar o vídeo real de uso (clique para ampliar se algum diretor quiser ver detalhes).",
      "Filtros instantâneos por agência, programa, projetista e status + geração de link de envio com 1 clique.",
      "Benefício: zero proposta esquecida na gaveta e restrições barradas antes de gerar fila.",
    ],
    transitionHook: "Quando a proposta avança no estoque, o produtor recebe o link para enviar a documentação.",
    executiveQuestion: "Quantas propostas paradas hoje na ponta ganhariam tração com essa visibilidade?",
  },
  {
    id: "envio-documentacao",
    number: 5,
    act: "Envio de Documentação",
    title: "Envio Digital pelo Produtor — Sem Login e Zero Papel",
    timeRange: "2:25 – 3:05",
    targetSeconds: 40,
    headlineScript:
      "Veja no vídeo real como o produtor ou projetista envia a documentação: ele abre um link seguro com token único pelo celular, sem criar senha, e vê exatamente o checklist obrigatório.",
    talkingPoints: [
      "316 links seguros por token já emitidos na operação real.",
      "Barra de progresso em tempo real, validação de formato CAR e lista de inversões.",
      "Benefício para a agência: fim do recebimento desorganizado por WhatsApp e papel avulso.",
    ],
    transitionHook: "Assim que o produtor envia, tudo cai direto na esteira de validação da equipe.",
    executiveQuestion: "Quanto atendimento presencial repetitivo economizamos quando o produtor envia do celular?",
  },
  {
    id: "validacao-documentos",
    number: 6,
    act: "Validação dos Recebidos",
    title: "Validação Item a Item Antes de Ir para a Central",
    timeRange: "3:05 – 3:45",
    targetSeconds: 40,
    headlineScript:
      "Aqui está o coração da qualidade para a Central: na tela de Validação, o analista confere cada documento recebido, aprova ou reprova com motivo registrado — já foram 2.685 arquivos auditados.",
    talkingPoints: [
      "1.979 documentos aprovados (73,7%) e 298 reprovados ainda na agência com guia de correção.",
      "Benefício direto para a Central: redução drástica de devoluções por falta ou erro de documento.",
      "Controle total de quem aprovou, quando e o que falta para liberar o envio.",
    ],
    transitionHook: "Além de estoque, envio e validação, a plataforma reúne diferenciais técnicos únicos.",
    executiveQuestion: "Quanto ganha a Central quando 298 erros são barrados antes de entrar na fila?",
  },
  {
    id: "melhores-pontos",
    number: 7,
    act: "Melhores Pontos",
    title: "PRONAF A2, Parâmetros BNB, Certidões e Projetistas",
    timeRange: "3:45 – 4:25",
    targetSeconds: 40,
    headlineScript:
      "Nos melhores pontos da plataforma: geramos o .xlsm oficial preservando 100% das macros VBA, aplicamos 27 regras normativas BNB em 2.001 municípios, automatizamos certidões e conectamos 21 projetistas.",
    talkingPoints: [
      "PRONAF A2 Digital com privacidade LGPD (dados pessoais processados só no navegador).",
      "Parecer PDF de Conformidade Técnica (F3/F4) + tetos VMIC de 11 UFs.",
      "Automatizador de Certidões e Portal de Projetistas com RBAC multi-agência.",
    ],
    transitionHook: "Tudo isso já está pronto, validado e operando — falta apenas a autorização formal.",
    executiveQuestion: "Que outra solução entrega padrão técnico, zero-papel e LGPD sem trocar o .xlsm?",
  },
  {
    id: "autorizacao",
    number: 8,
    act: "Autorização",
    title: "Decisão Solicitada: Autorizar a Implantação",
    timeRange: "4:25 – 5:00",
    targetSeconds: 35,
    headlineScript:
      "Senhores diretores, resumindo em uma frase: resolvemos os problemas de estoque, envio e validação entre agências e centrais sem ruptura de TI. Peço autorização para iniciar a implantação oficial.",
    talkingPoints: [
      "Reforçar o comparativo Antes vs. Com a Plataforma.",
      "Destacar as 3 garantias: zero troca de sistema core, operação já validada e início imediato.",
      "Fechar com pergunta clara de aprovação e disponibilidade para abrir o sistema ao vivo.",
    ],
    transitionHook: "Podemos autorizar a implantação e definir o cronograma de ativação com as agências?",
    executiveQuestion: "Podemos aprovar o início da implantação oficial nesta semana?",
  },
];
