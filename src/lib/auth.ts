import { createHmac, randomInt, timingSafeEqual } from "crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";
import type { UserDocument, UserRole } from "./mongodb";

export const SESSION_COOKIE_NAME = "aquasphere_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionUser {
  userId: string;
  role: UserRole;
  fullName: string;
  phone: string;
  orgName: string;
  district: string;
  farmCount?: string;
  buyerType?: string;
  exp: number;
}

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET?.trim() ||
    "aquasphere-local-dev-secret-change-in-production-2026"
  );
}

export function generateSixDigitOtp(): string {
  return String(randomInt(100000, 1000000));
}

export function hashOtp(phone: string, mode: "register" | "login", otp: string): string {
  return createHmac("sha256", getAuthSecret())
    .update(`${mode}:${phone}:${otp}`)
    .digest("hex");
}

export function verifyOtpHash(
  phone: string,
  mode: "register" | "login",
  otp: string,
  storedHash: string
): boolean {
  const computed = Buffer.from(hashOtp(phone, mode, otp), "utf8");
  const expected = Buffer.from(storedHash, "utf8");
  if (computed.length !== expected.length) return false;
  return timingSafeEqual(computed, expected);
}

function signPayload(payloadB64: string): string {
  return createHmac("sha256", getAuthSecret()).update(payloadB64).digest("base64url");
}

export function createSessionToken(user: UserDocument & { _id: { toString(): string } }): string {
  const payload: SessionUser = {
    userId: user._id.toString(),
    role: user.role,
    fullName: user.fullName,
    phone: user.phone,
    orgName: user.orgName,
    district: user.district,
    farmCount: user.farmCount,
    buyerType: user.buyerType,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signPayload(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): SessionUser | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;

  const expectedSig = signPayload(encoded);
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionUser & { pondCount?: string };
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    if (!parsed.farmCount && parsed.pondCount) {
      parsed.farmCount = parsed.pondCount.replace(/Ponds/gi, "Farms");
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function setSessionCookie(
  user: UserDocument & { _id: { toString(): string } }
): Promise<void> {
  const token = createSessionToken(user);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  await io();
  return verifySessionToken(token);
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
