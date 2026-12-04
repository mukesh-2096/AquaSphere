import { NextRequest, NextResponse } from "next/server";
import { setSessionCookie, verifyOtpHash } from "@/lib/auth";
import { getDb, OtpChallengeDocument, UserDocument } from "@/lib/mongodb";
import { normalizeIndianMobile, validateOtpWithMessageCentral } from "@/lib/messageCentral";

const MAX_OTP_ATTEMPTS = 5;

interface VerifyOtpBody {
  mode?: "register" | "login";
  phone?: string;
  otp?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as VerifyOtpBody | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const mode = body.mode === "login" ? "login" : "register";
    const normalizedPhone = normalizeIndianMobile(body.phone || "");
    const otp = (body.otp || "").replace(/\D/g, "");

    if (!normalizedPhone) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit mobile number." },
        { status: 400 }
      );
    }
    if (otp.length < 4 || otp.length > 8) {
      return NextResponse.json(
        { error: "Please enter the OTP sent to your mobile." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const usersCol = db.collection<UserDocument>("users");
    const otpCol = db.collection<OtpChallengeDocument>("otp_challenges");

    const challenge = await otpCol.findOne(
      { phone: normalizedPhone, mode },
      { sort: { createdAt: -1 } }
    );

    if (!challenge) {
      return NextResponse.json(
        { error: "No active OTP request found. Please request a new OTP." },
        { status: 400 }
      );
    }

    if (new Date(challenge.expiresAt).getTime() <= Date.now()) {
      await otpCol.deleteOne({ _id: challenge._id });
      return NextResponse.json(
        { error: "This OTP has expired. Please request a new OTP." },
        { status: 400 }
      );
    }

    if (challenge.attempts >= MAX_OTP_ATTEMPTS) {
      await otpCol.deleteOne({ _id: challenge._id });
      return NextResponse.json(
        { error: "Too many incorrect attempts. Please request a new OTP." },
        { status: 429 }
      );
    }

    // Validate OTP against Message Central VerifyNow v3 or local dev fallback hash
    if (challenge.provider === "messagecentral") {
      if (!challenge.verificationId) {
        return NextResponse.json(
          { error: "Verification session missing. Please request a new OTP." },
          { status: 400 }
        );
      }

      const mcResult = await validateOtpWithMessageCentral(
        challenge.verificationId,
        normalizedPhone,
        otp
      );
      if (!mcResult.valid) {
        await otpCol.updateOne({ _id: challenge._id }, { $inc: { attempts: 1 } });
        const remaining = MAX_OTP_ATTEMPTS - (challenge.attempts + 1);
        return NextResponse.json(
          {
            error:
              mcResult.errorMessage ||
              (remaining > 0
                ? `Incorrect OTP. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`
                : "Too many incorrect attempts. Please request a new OTP."),
          },
          { status: 401 }
        );
      }
    } else {
      const isMatch =
        Boolean(challenge.otpHash) &&
        verifyOtpHash(normalizedPhone, mode, otp, challenge.otpHash!);
      if (!isMatch) {
        await otpCol.updateOne({ _id: challenge._id }, { $inc: { attempts: 1 } });
        const remaining = MAX_OTP_ATTEMPTS - (challenge.attempts + 1);
        return NextResponse.json(
          {
            error:
              remaining > 0
                ? `Incorrect OTP. ${remaining} attempt${remaining === 1 ? "" : "s"} remaining.`
                : "Too many incorrect attempts. Please request a new OTP.",
          },
          { status: 401 }
        );
      }
    }

    let user: (UserDocument & { _id: NonNullable<UserDocument["_id"]> }) | null = null;

    if (mode === "register") {
      if (!challenge.pendingProfile) {
        return NextResponse.json(
          { error: "Registration details expired. Please submit your details again." },
          { status: 400 }
        );
      }

      const alreadyExists = await usersCol.findOne({ phone: normalizedPhone });
      if (alreadyExists && alreadyExists._id) {
        return NextResponse.json(
          { error: "This mobile number is already registered. Please log in." },
          { status: 409 }
        );
      }

      const now = new Date();
      const newUserDoc: UserDocument = {
        role: challenge.pendingProfile.role,
        fullName: challenge.pendingProfile.fullName,
        phone: normalizedPhone,
        orgName: challenge.pendingProfile.orgName,
        district: challenge.pendingProfile.district,
        farmCount: challenge.pendingProfile.farmCount,
        buyerType: challenge.pendingProfile.buyerType,
        verified: true,
        createdAt: now,
        updatedAt: now,
      };

      const insertRes = await usersCol.insertOne(newUserDoc);
      user = { ...newUserDoc, _id: insertRes.insertedId };
    } else {
      const existing = await usersCol.findOne({ phone: normalizedPhone });
      if (!existing || !existing._id) {
        return NextResponse.json(
          { error: "Account not found. Please register first." },
          { status: 404 }
        );
      }
      const legacyDoc = existing as UserDocument & { pondCount?: string };
      const migratedFarmCount =
        existing.role === "farmer" && !existing.farmCount && legacyDoc.pondCount
          ? legacyDoc.pondCount.replace(/Ponds/gi, "Farms")
          : existing.farmCount;

      if (migratedFarmCount && !existing.farmCount && legacyDoc.pondCount) {
        await usersCol.updateOne(
          { _id: existing._id },
          {
            $set: { farmCount: migratedFarmCount, updatedAt: new Date() },
            $unset: { pondCount: "" },
          }
        );
      } else {
        await usersCol.updateOne(
          { _id: existing._id },
          { $set: { updatedAt: new Date() } }
        );
      }
      user = { ...existing, farmCount: migratedFarmCount, _id: existing._id };
    }

    await otpCol.deleteMany({ phone: normalizedPhone, mode });
    await setSessionCookie(user);

    const redirectTo =
      user.role === "buyer" ? "/buyer/dashboard" : "/farmer/dashboard";

    return NextResponse.json({
      ok: true,
      redirectTo,
      user: {
        userId: user._id.toString(),
        role: user.role,
        fullName: user.fullName,
        phone: user.phone,
        orgName: user.orgName,
        district: user.district,
        farmCount: user.farmCount,
        buyerType: user.buyerType,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to verify OTP.";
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
