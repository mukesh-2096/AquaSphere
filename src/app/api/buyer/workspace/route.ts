import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, setSessionCookie } from "@/lib/auth";
import { loadBuyerWorkspace, saveBuyerWorkspace } from "@/lib/buyerStore";
import { getDb, type UserDocument } from "@/lib/mongodb";
import type { BuyerWorkspaceState } from "@/models/buyer";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (user.role !== "buyer") {
      return NextResponse.json(
        { error: "Only buyer accounts can access buyer workspace." },
        { status: 403 }
      );
    }

    const workspace = await loadBuyerWorkspace(user);
    return NextResponse.json({ ok: true, workspace });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load buyer workspace.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (user.role !== "buyer") {
      return NextResponse.json(
        { error: "Only buyer accounts can update buyer workspace." },
        { status: 403 }
      );
    }

    const body = (await request.json().catch(() => null)) as {
      workspace?: BuyerWorkspaceState;
      syncUserProfile?: boolean;
    } | null;

    if (!body?.workspace) {
      return NextResponse.json(
        { error: "Invalid workspace payload." },
        { status: 400 }
      );
    }

    const saved = await saveBuyerWorkspace(user, body.workspace);

    // Sync business name, district, or buyerType back to users collection when edited from Business Profile
    if (body.syncUserProfile && saved.profile) {
      const db = await getDb();
      const usersCol = db.collection<UserDocument>("users");
      const filter = ObjectId.isValid(user.userId)
        ? { _id: new ObjectId(user.userId) }
        : { phone: user.phone };

      const updatedUser = await usersCol.findOneAndUpdate(
        filter,
        {
          $set: {
            orgName: saved.profile.businessName.trim() || user.orgName,
            district: saved.profile.district.trim() || user.district,
            buyerType: saved.profile.buyerType,
            updatedAt: new Date(),
          },
        },
        { returnDocument: "after" }
      );

      if (updatedUser && updatedUser._id) {
        await setSessionCookie({ ...updatedUser, _id: updatedUser._id });
      }
    }

    return NextResponse.json({ ok: true, workspace: saved });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save buyer workspace.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
