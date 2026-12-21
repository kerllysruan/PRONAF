import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {},
}));

import {
  PITCH_SLIDES_META,
  VERIFIED_SNAPSHOT_METRICS,
  aggregatePitchMetrics,
  calculateScaleProjection,
  formatCompactBRL,
  formatMonthLabel,
} from "../pitchData";

describe("pitchData", () => {
  it("keeps the executive pitch deck timed to exactly 10 minutes (600 seconds)", () => {
    expect(PITCH_SLIDES_META).toHaveLength(10);
    const totalSeconds = PITCH_SLIDES_META.reduce((acc, s) => acc + s.targetSeconds, 0);
    expect(totalSeconds).toBe(600);
  });

  it("aggregates raw stock rows into clean non-PII metrics", () => {
    const metrics = aggregatePitchMetrics(
      [
        {
          status: "CONCLUÍDO",
          credit_program: "PRONAF A 699",
          estimated_value: 50000,
          municipio: "GOVERNADOR NUNES FREIRE",
          created_at: "2026-04-10T12:00:00Z",
          agency_id: "ag-1",
        },
        {
          status: "RESTRIÇÃO",
          credit_program: "PRONAF MAIS ALIMENTOS (434)",
          estimated_value: 150000,
          municipio: "SANTA INÊS",
          created_at: "2026-05-12T12:00:00Z",
          agency_id: "ag-2",
        },
        {
          status: "AUTORIZADO ENVIO CENTRAL",
          credit_program: "PRONAF A (368)",
          estimated_value: 50000,
          municipio: "PRESISDENTE MÉDICI",
          created_at: "2026-05-20T12:00:00Z",
          agency_id: "ag-1",
        },
      ],
      { "ag-1": "Gov. Nunes Freire", "ag-2": "Santa Inês" },
      {
        agenciesCount: 2,
        activeProjetistasCount: 10,
        internalProfilesCount: 5,
        inversoesRefCount: 182,
        docTotal: 100,
        docApproved: 70,
        docPending: 20,
        docRejected: 10,
        tokensIssued: 25,
      }
    );

    expect(metrics.source).toBe("live");
    expect(metrics.totalProposals).toBe(3);
    expect(metrics.totalVolume).toBe(250000);
    expect(metrics.concludedQty).toBe(1);
    expect(metrics.restrictionQty).toBe(1);
    expect(metrics.authorizedCentralQty).toBe(1);
    expect(metrics.municipalitiesCount).toBe(3);
    expect(metrics.monthlyTrend[1].cumulativeValue).toBe(250000);
    expect(metrics.byProgram[0].program).toBe("PRONAF MAIS ALIMENTOS (434)");
  });

  it("scales linearly from verified pilot average", () => {
    const base = calculateScaleProjection(2, VERIFIED_SNAPSHOT_METRICS);
    expect(base.projectedProposals).toBe(VERIFIED_SNAPSHOT_METRICS.totalProposals);
    expect(base.projectedVolume).toBeCloseTo(VERIFIED_SNAPSHOT_METRICS.totalVolume, 2);

    const ten = calculateScaleProjection(10, VERIFIED_SNAPSHOT_METRICS);
    expect(ten.projectedVolume).toBeCloseTo(VERIFIED_SNAPSHOT_METRICS.totalVolume * 5, 2);
  });

  it("formats compact BRL values and month labels in pt-BR", () => {
    expect(formatCompactBRL(22166453.64)).toBe("R$ 22,17 mi");
    expect(formatCompactBRL(45000)).toBe("R$ 45 mil");
    expect(formatMonthLabel("2026-04")).toBe("Abr/26");
  });
});
