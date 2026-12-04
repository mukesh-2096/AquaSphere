import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, setSessionCookie } from "@/lib/auth";
import { getDb, UserDocument } from "@/lib/mongodb";

interface UpdateProfileBody {
  fullName?: string;
  orgName?: string;
  district?: string;
  farmCount?: string;
  buyerType?: string;
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json().catch(() => null)) as UpdateProfileBody | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const fullName = (body.fullName || "").trim();
    const orgName = (body.orgName || "").trim();
    const district = (body.district || "").trim();

    if (!fullName || !orgName || !district) {
      return NextResponse.json(
        { error: "Name, farm/company name, and district are required." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const usersCol = db.collection<UserDocument>("users");

    const updateFields: Partial<UserDocument> = {
      fullName,
      orgName,
      district,
      updatedAt: new Date(),
    };

    if (session.role === "farmer" && body.farmCount) {
      updateFields.farmCount = body.farmCount.trim();
    }
    if (session.role === "buyer" && body.buyerType) {
      updateFields.buyerType = body.buyerType.trim();
    }

    const filter = ObjectId.isValid(session.userId)
      ? { _id: new ObjectId(session.userId) }
      : { phone: session.phone };

    const updated = await usersCol.findOneAndUpdate(
      filter,
      { $set: updateFields, $unset: { pondCount: "" } },
      { returnDocument: "after" }
    );

    if (!updated || !updated._id) {
      return NextResponse.json({ error: "User record not found." }, { status: 404 });
    }

    await setSessionCookie({ ...updated, _id: updated._id });

    return NextResponse.json({
      ok: true,
      user: {
        userId: updated._id.toString(),
        role: updated.role,
        fullName: updated.fullName,
        phone: updated.phone,
        orgName: updated.orgName,
        district: updated.district,
        farmCount: updated.farmCount,
        buyerType: updated.buyerType,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update profile.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
