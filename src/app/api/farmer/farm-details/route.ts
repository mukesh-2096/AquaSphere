import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  loadFarmerFarmDetails,
  normalizeFarmsInput,
  summarizeFarmDetails,
} from "@/lib/farmDetails";
import {
  type FarmerFarmDetailsDocument,
  type UserDocument,
  getDb,
} from "@/lib/mongodb";

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "farmer") {
      return NextResponse.json(
        { error: "Only farmer accounts have farm details." },
        { status: 403 }
      );
    }

    const result = await loadFarmerFarmDetails(session.userId, session.phone);
    return NextResponse.json({
      ok: true,
      hasDetails: result.hasDetails,
      details: result.summary,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load farm details.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "farmer") {
      return NextResponse.json(
        { error: "Only farmer accounts can update farm details." },
        { status: 403 }
      );
    }

    const body = (await request.json().catch(() => null)) as {
      farms?: unknown;
    } | null;
    if (!body || !("farms" in body)) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const normalized = normalizeFarmsInput(body.farms);
    if (!normalized.ok) {
      return NextResponse.json({ error: normalized.error }, { status: 400 });
    }

    const now = new Date();
    const summary = summarizeFarmDetails(normalized.farms, now.toISOString());

    const db = await getDb();
    const col = db.collection<FarmerFarmDetailsDocument>("farm_details");
    const usersCol = db.collection<UserDocument>("users");

    const embeddedDetails = {
      farms: summary.farms,
      totalWholeAreaAcres: summary.totalWholeAreaAcres,
      totalPondWaterAreaAcres: summary.totalPondWaterAreaAcres,
      totalFarmsCount: summary.totalFarmsCount,
      totalPondsCount: summary.totalPondsCount,
      updatedAt: now,
    };

    const userFilter = ObjectId.isValid(session.userId)
      ? { _id: new ObjectId(session.userId) }
      : { phone: session.phone };

    await Promise.all([
      col.updateOne(
        { userId: session.userId },
        {
          $set: {
            userId: session.userId,
            phone: session.phone,
            ...embeddedDetails,
          },
          $setOnInsert: {
            createdAt: now,
          },
        },
        { upsert: true }
      ),
      usersCol.updateOne(userFilter, {
        $set: {
          farmDetails: embeddedDetails,
          updatedAt: now,
        },
      }),
    ]);

    return NextResponse.json({
      ok: true,
      hasDetails: summary.farms.length > 0,
      details: summary,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save farm details.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
