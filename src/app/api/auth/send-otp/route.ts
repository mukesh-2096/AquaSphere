import { NextRequest, NextResponse } from "next/server";
import { generateSixDigitOtp, hashOtp } from "@/lib/auth";
import { getDb, OtpChallengeDocument, PendingProfile, UserDocument, UserRole } from "@/lib/mongodb";
import {
  maskMobile,
  normalizeIndianMobile,
  sendOtpWithMessageCentral,
} from "@/lib/messageCentral";

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const RESEND_COOLDOWN_MS = 30 * 1000; // 30 seconds

interface SendOtpBody {
  mode?: "register" | "login";
  phone?: string;
  role?: UserRole;
  fullName?: string;
  orgName?: string;
  district?: string;
  farmCount?: string;
  buyerType?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as SendOtpBody | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const mode = body.mode === "login" ? "login" : "register";
    const normalizedPhone = normalizeIndianMobile(body.phone || "");
    if (!normalizedPhone) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    let pendingProfile: PendingProfile | undefined;
    if (mode === "register") {
      const role: UserRole = body.role === "buyer" ? "buyer" : "farmer";
      const fullName = (body.fullName || "").trim();
      const orgName = (body.orgName || "").trim();
      const district = (body.district || "").trim();

      if (!fullName || !orgName || !district) {
        return NextResponse.json(
          { error: "Please fill in your name, farm/company name, and district." },
          { status: 400 }
        );
      }

      pendingProfile = {
        role,
        fullName,
        orgName,
        district,
        farmCount: role === "farmer" ? (body.farmCount || "1–2 Farms").trim() : undefined,
        buyerType:
          role === "buyer" ? (body.buyerType || "Processor / Exporter").trim() : undefined,
      };
    }

    const db = await getDb();
    const usersCol = db.collection<UserDocument>("users");
    const otpCol = db.collection<OtpChallengeDocument>("otp_challenges");

    const existingUser = await usersCol.findOne({ phone: normalizedPhone });
    if (mode === "register" && existingUser) {
      return NextResponse.json(
        { error: "This mobile number is already registered. Please go to Login." },
        { status: 409 }
      );
    }
    if (mode === "login" && !existingUser) {
      return NextResponse.json(
        { error: "No AquaSphere account found for this mobile number. Please register first." },
        { status: 404 }
      );
    }

    // Rate-limit resend requests within 30s
    const recentChallenge = await otpCol.findOne(
      { phone: normalizedPhone, mode },
      { sort: { createdAt: -1 } }
    );
    if (recentChallenge) {
      const elapsed = Date.now() - new Date(recentChallenge.createdAt).getTime();
      if (elapsed < RESEND_COOLDOWN_MS) {
        const waitSeconds = Math.ceil((RESEND_COOLDOWN_MS - elapsed) / 1000);
        return NextResponse.json(
          { error: `Please wait ${waitSeconds}s before requesting another OTP.` },
          { status: 429 }
        );
      }
    }

    const fallbackOtp = generateSixDigitOtp();
    const sendResult = await sendOtpWithMessageCentral(normalizedPhone, fallbackOtp);

    const now = new Date();
    const expiresAt = new Date(now.getTime() + OTP_TTL_MS);

    await otpCol.deleteMany({ phone: normalizedPhone, mode });
    await otpCol.insertOne({
      phone: normalizedPhone,
      mode,
      provider: sendResult.provider,
      verificationId: sendResult.verificationId,
      otpHash:
        sendResult.provider === "dev-fallback"
          ? hashOtp(normalizedPhone, mode, fallbackOtp)
          : undefined,
      pendingProfile,
      attempts: 0,
      expiresAt,
      createdAt: now,
    });

    return NextResponse.json({
      ok: true,
      mode,
      maskedPhone: maskMobile(normalizedPhone),
      expiresInSeconds: OTP_TTL_MS / 1000,
      provider: sendResult.provider,
      ...(sendResult.devOtp ? { devOtp: sendResult.devOtp } : {}),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send OTP.";
    const isDbError =
      message.includes("ECONNREFUSED") ||
      message.includes("Server selection timed out") ||
      message.includes("Mongo");
    return NextResponse.json(
      {
        error: isDbError
          ? "Database connection failed. Please ensure MongoDB is running and MONGODB_URI is configured."
          : message,
      },
      { status: isDbError ? 503 : 500 }
    );
  }
}
