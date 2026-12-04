import type { SessionUser } from "./auth";
import { getDb } from "./mongodb";
import type { BuyerWorkspaceState } from "@/models/buyer";
import { buildInitialBuyerWorkspace } from "@/services/buyerDemoData";

interface BuyerWorkspaceDocument extends BuyerWorkspaceState {
  userId: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Load or initialize a buyer's persistent procurement workspace in MongoDB. */
export async function loadBuyerWorkspace(
  user: SessionUser
): Promise<BuyerWorkspaceState> {
  const db = await getDb();
  const col = db.collection<BuyerWorkspaceDocument>("buyer_workspaces");

  const existing = await col.findOne({
    $or: [{ userId: user.userId }, { phone: user.phone }],
  });

  if (existing) {
    return {
      profile: existing.profile,
      savedListingIds: existing.savedListingIds ?? [],
      offers: existing.offers ?? [],
      requirements: existing.requirements ?? [],
      orders: existing.orders ?? [],
      payments: existing.payments ?? [],
      notifications: existing.notifications ?? [],
    };
  }

  const initial = buildInitialBuyerWorkspace({
    orgName: user.orgName,
    district: user.district,
    buyerType: user.buyerType,
  });

  const now = new Date();
  await col.updateOne(
    { userId: user.userId },
    {
      $setOnInsert: {
        userId: user.userId,
        phone: user.phone,
        ...initial,
        createdAt: now,
        updatedAt: now,
      },
    },
    { upsert: true }
  );

  return initial;
}

/** Save updated buyer workspace state to MongoDB. */
export async function saveBuyerWorkspace(
  user: SessionUser,
  workspace: BuyerWorkspaceState
): Promise<BuyerWorkspaceState> {
  const db = await getDb();
  const col = db.collection<BuyerWorkspaceDocument>("buyer_workspaces");
  const now = new Date();

  await col.updateOne(
    { userId: user.userId },
    {
      $set: {
        userId: user.userId,
        phone: user.phone,
        profile: workspace.profile,
        savedListingIds: workspace.savedListingIds,
        offers: workspace.offers,
        requirements: workspace.requirements,
        orders: workspace.orders,
        payments: workspace.payments,
        notifications: workspace.notifications,
        updatedAt: now,
      },
      $setOnInsert: {
        createdAt: now,
      },
    },
    { upsert: true }
  );

  return workspace;
}
