export type PondStatus = "Active" | "Preparation" | "Idle";

export interface PondDetail {
  id: string;
  name: string;
  areaAcres: number;
  species: string;
  status: PondStatus;
}

export interface FarmDetail {
  id: string;
  name: string;
  location: string;
  totalAreaAcres: number;
  pondsAreaAcres: number;
  ponds: PondDetail[];
}

export interface FarmerFarmDetailsSummary {
  farms: FarmDetail[];
  totalWholeAreaAcres: number;
  totalPondWaterAreaAcres: number;
  totalFarmsCount: number;
  totalPondsCount: number;
  updatedAt: string | null;
}

/** Round area values cleanly to two decimal places. */
export function roundArea(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.round(value * 100) / 100;
}

/** Convert acres to hectares (1 acre = 0.404686 ha) rounded to 2 decimals. */
export function acresToHectares(acres: number): number {
  return roundArea(acres * 0.404686);
}

/** Recompute per-farm pond water area and farmer-wide whole area metrics. */
export function summarizeFarmDetails(
  farms: FarmDetail[],
  updatedAt: string | null = null
): FarmerFarmDetailsSummary {
  const normalizedFarms = farms.map((farm) => {
    const pondsAreaAcres = roundArea(
      farm.ponds.reduce((sum, pond) => sum + roundArea(pond.areaAcres), 0)
    );
    const totalAreaAcres =
      farm.totalAreaAcres > 0 ? roundArea(farm.totalAreaAcres) : pondsAreaAcres;

    return {
      ...farm,
      totalAreaAcres,
      pondsAreaAcres,
    };
  });

  const totalPondsCount = normalizedFarms.reduce(
    (sum, farm) => sum + farm.ponds.length,
    0
  );
  const totalPondWaterAreaAcres = roundArea(
    normalizedFarms.reduce((sum, farm) => sum + farm.pondsAreaAcres, 0)
  );
  const totalWholeAreaAcres = roundArea(
    normalizedFarms.reduce((sum, farm) => sum + farm.totalAreaAcres, 0)
  );

  return {
    farms: normalizedFarms,
    totalWholeAreaAcres,
    totalPondWaterAreaAcres,
    totalFarmsCount: normalizedFarms.length,
    totalPondsCount,
    updatedAt,
  };
}
