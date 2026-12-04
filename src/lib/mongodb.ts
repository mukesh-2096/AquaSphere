import { Db, MongoClient, ObjectId } from "mongodb";
import type { FarmDetail, PondDetail, PondStatus } from "./farmAreaUtils";

export type { FarmDetail, PondDetail, PondStatus };
export type UserRole = "farmer" | "buyer";

export interface FarmerFarmDetailsDocument {
  _id?: ObjectId;
  userId: string;
  phone: string;
  farms: FarmDetail[];
  totalWholeAreaAcres: number;
  totalPondWaterAreaAcres: number;
  totalFarmsCount: number;
  totalPondsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserFarmDetailsEmbedded {
  farms: FarmDetail[];
  totalWholeAreaAcres: number;
  totalPondWaterAreaAcres: number;
  totalFarmsCount: number;
  totalPondsCount: number;
  updatedAt: Date;
}

export interface UserDocument {
  _id?: ObjectId;
  role: UserRole;
  fullName: string;
  phone: string; // normalized 10-digit Indian mobile
  orgName: string;
  district: string;
  farmCount?: string;
  farmDetails?: UserFarmDetailsEmbedded;
  buyerType?: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PendingProfile {
  role: UserRole;
  fullName: string;
  orgName: string;
  district: string;
  farmCount?: string;
  buyerType?: string;
}

export interface OtpChallengeDocument {
  _id?: ObjectId;
  phone: string;
  mode: "register" | "login";
  provider: "messagecentral" | "dev-fallback";
  verificationId?: string;
  otpHash?: string;
  pendingProfile?: PendingProfile;
  attempts: number;
  expiresAt: Date;
  createdAt: Date;
}

declare global {
  var _aquaMongoClientPromise: Promise<MongoClient> | undefined;
  var _aquaIndexesInitialized: boolean | undefined;
}

function getMongoUri(): string {
  return process.env.MONGODB_URI?.trim() || "mongodb://127.0.0.1:27017";
}

function getDbName(): string {
  return process.env.MONGODB_DB?.trim() || "aquasphere";
}

async function getClient(): Promise<MongoClient> {
  if (!globalThis._aquaMongoClientPromise) {
    const client = new MongoClient(getMongoUri(), {
      serverSelectionTimeoutMS: 5000,
    });
    globalThis._aquaMongoClientPromise = client.connect().catch((err) => {
      globalThis._aquaMongoClientPromise = undefined;
      throw err;
    });
  }
  return globalThis._aquaMongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClient();
  const db = client.db(getDbName());

  if (!globalThis._aquaIndexesInitialized) {
    globalThis._aquaIndexesInitialized = true;
    await Promise.all([
      db.collection<UserDocument>("users").createIndex({ phone: 1 }, { unique: true }),
      db
        .collection<OtpChallengeDocument>("otp_challenges")
        .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
      db
        .collection<OtpChallengeDocument>("otp_challenges")
        .createIndex({ phone: 1, mode: 1, createdAt: -1 }),
      db
        .collection<FarmerFarmDetailsDocument>("farm_details")
        .createIndex({ userId: 1 }, { unique: true }),
    ]).catch(() => {
      globalThis._aquaIndexesInitialized = false;
    });
  }

  return db;
}
