export interface StatusBreakdownItem {
  status: string;
  label: string;
  qty: number;
  value: number;
  color: string;
}

export interface ProgramBreakdownItem {
  program: string;
  shortLabel: string;
  qty: number;
  value: number;
  pct: number;
}

export interface MonthlyTrendItem {
  month: string;
  label: string;
  qty: number;
  value: number;
  cumulativeValue: number;
}

export interface AgencyBreakdownItem {
  name: string;
  qty: number;
  value: number;
}

export interface MunicipalityItem {
  name: string;
  qty: number;
  value: number;
}

export interface DocAuditBreakdown {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
  tokensIssued: number;
}

export interface PitchMetrics {
  source: "live" | "snapshot";
  updatedAt: string;
  totalProposals: number;
  totalVolume: number;
  averageTicket: number;
  concludedQty: number;
  concludedVolume: number;
  authorizedCentralQty: number;
  authorizedCentralVolume: number;
  sentCentralQty: number;
  sentCentralVolume: number;
  awaitingInterviewQty: number;
  awaitingInterviewVolume: number;
  restrictionQty: number;
  restrictionVolume: number;
  agenciesCount: number;
  municipalitiesCount: number;
  activeProjetistasCount: number;
  internalProfilesCount: number;
  inversoesRefCount: number;
  docAudit: DocAuditBreakdown;
  byStatus: StatusBreakdownItem[];
  byProgram: ProgramBreakdownItem[];
  monthlyTrend: MonthlyTrendItem[];
  byAgency: AgencyBreakdownItem[];
  topMunicipalities: MunicipalityItem[];
}

export interface PitchSlideMeta {
  id: string;
  number: number;
  act: string;
  title: string;
  timeRange: string;
  targetSeconds: number;
  headlineScript: string;
  talkingPoints: string[];
  transitionHook: string;
  executiveQuestion: string;
}
