import { randomUUID } from "crypto";
import { ObjectId } from "mongodb";
import {
  type FarmDetail,
  type FarmerFarmDetailsSummary,
  type PondDetail,
  type PondStatus,
  roundArea,
  summarizeFarmDetails,
} from "./farmAreaUtils";
import {
  type FarmerFarmDetailsDocument,
  type UserDocument,
  getDb,
} from "./mongodb";

export type { FarmerFarmDetailsSummary };
export { summarizeFarmDetails };

const VALID_POND_STATUSES: ReadonlySet<PondStatus> = new Set([
  "Active",
  "Preparation",
  "Idle",
]);

/** Validate and sanitize farm + nested pond payloads from client requests. */
export function normalizeFarmsInput(
  rawFarms: unknown
): { ok: true; farms: FarmDetail[] } | { ok: false; error: string } {
  if (!Array.isArray(rawFarms)) {
    return { ok: false, error: "Farms list must be an array." };
  }

  const farms: FarmDetail[] = [];

  for (let fIdx = 0; fIdx < rawFarms.length; fIdx++) {
    const rawFarm = rawFarms[fIdx] as Record<string, unknown> | null;
    if (!rawFarm || typeof rawFarm !== "object") {
      return { ok: false, error: `Farm #${fIdx + 1} is invalid.` };
    }

    const name = typeof rawFarm.name === "string" ? rawFarm.name.trim() : "";
    const location =
      typeof rawFarm.location === "string" ? rawFarm.location.trim() : "";

    if (!name) {
      return { ok: false, error: `Farm #${fIdx + 1} requires a farm name.` };
    }
    if (!location) {
      return {
        ok: false,
        error: `Farm "${name}" requires a village / district location.`,
      };
    }

    const rawPonds = Array.isArray(rawFarm.ponds) ? rawFarm.ponds : [];
    const ponds: PondDetail[] = [];

    for (let pIdx = 0; pIdx < rawPonds.length; pIdx++) {
      const rawPond = rawPonds[pIdx] as Record<string, unknown> | null;
      if (!rawPond || typeof rawPond !== "object") {
        return {
          ok: false,
          error: `Pond #${pIdx + 1} in "${name}" is invalid.`,
        };
      }

      const pondName =
        typeof rawPond.name === "string" ? rawPond.name.trim() : "";
      const pondArea = Number(rawPond.areaAcres);
      const species =
        typeof rawPond.species === "string" && rawPond.species.trim()
          ? rawPond.species.trim()
          : "Vannamei";
      const rawStatus =
        typeof rawPond.status === "string"
          ? (rawPond.status.trim() as PondStatus)
          : "Active";
      const status: PondStatus = VALID_POND_STATUSES.has(rawStatus)
        ? rawStatus
        : "Active";

      if (!pondName) {
        return {
          ok: false,
          error: `Pond #${pIdx + 1} in "${name}" requires a pond name or number.`,
        };
      }
      if (!Number.isFinite(pondArea) || pondArea <= 0) {
        return {
          ok: false,
          error: `"${pondName}" in "${name}" must have a valid pond area greater than 0 acres.`,
        };
      }

      ponds.push({
        id:
          typeof rawPond.id === "string" && rawPond.id.trim()
            ? rawPond.id.trim()
            : randomUUID(),
        name: pondName,
        areaAcres: roundArea(pondArea),
        species,
        status,
      });
    }

    const pondsAreaAcres = roundArea(
      ponds.reduce((sum, pond) => sum + pond.areaAcres, 0)
    );
    const parsedFarmArea = Number(rawFarm.totalAreaAcres);

    if (!Number.isFinite(parsedFarmArea) || parsedFarmArea <= 0) {
      return {
        ok: false,
        error: `Farm "${name}" must have a total farm area greater than 0 acres.`,
      };
    }

    if (ponds.length > 0 && roundArea(parsedFarmArea) + 0.001 < pondsAreaAcres) {
      return {
        ok: false,
        error: `Farm "${name}" total area (${roundArea(parsedFarmArea)} ac) cannot be smaller than its combined pond area (${pondsAreaAcres} ac).`,
      };
    }

    farms.push({
      id:
        typeof rawFarm.id === "string" && rawFarm.id.trim()
          ? rawFarm.id.trim()
          : randomUUID(),
      name,
      location,
      totalAreaAcres: roundArea(parsedFarmArea),
      pondsAreaAcres,
      ponds,
    });
  }

  return { ok: true, farms };
}

/** Load saved farm details for a farmer from MongoDB (farm_details or users). */
export async function loadFarmerFarmDetails(
  userId: string,
  phone: string
): Promise<{ hasDetails: boolean; summary: FarmerFarmDetailsSummary }> {
  const db = await getDb();
  const col = db.collection<FarmerFarmDetailsDocument>("farm_details");

  const doc = await col.findOne({
    $or: [{ userId }, { phone }],
  });

  if (doc && Array.isArray(doc.farms) && doc.farms.length > 0) {
    return {
      hasDetails: true,
      summary: summarizeFarmDetails(
        doc.farms,
        doc.updatedAt ? doc.updatedAt.toISOString() : null
      ),
    };
  }

  const usersCol = db.collection<UserDocument>("users");
  const userFilter = ObjectId.isValid(userId)
    ? { $or: [{ _id: new ObjectId(userId) }, { phone }] }
    : { phone };
  const userDoc = await usersCol.findOne(userFilter);

  if (
    userDoc?.farmDetails &&
    Array.isArray(userDoc.farmDetails.farms) &&
    userDoc.farmDetails.farms.length > 0
  ) {
    return {
      hasDetails: true,
      summary: summarizeFarmDetails(
        userDoc.farmDetails.farms,
        userDoc.farmDetails.updatedAt
          ? userDoc.farmDetails.updatedAt.toISOString()
          : null
      ),
    };
  }

  return {
    hasDetails: false,
    summary: summarizeFarmDetails([], doc?.updatedAt?.toISOString() ?? null),
  };
}
