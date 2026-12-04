export function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) {
    return digits;
  }
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return null;
}

export function maskMobile(tenDigitPhone: string): string {
  if (tenDigitPhone.length !== 10) return tenDigitPhone;
  return `+91 ••••• •${tenDigitPhone.slice(-4)}`;
}

export interface SendOtpResult {
  provider: "messagecentral" | "dev-fallback";
  verificationId?: string;
  devOtp?: string;
}

export interface ValidateOtpResult {
  valid: boolean;
  errorMessage?: string;
}

interface CachedMcToken {
  token: string;
  fetchedAt: number;
}

declare global {
  var _aquaMcTokenCache: CachedMcToken | undefined;
}

const TOKEN_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function getMessageCentralConfig() {
  const baseUrl = (
    process.env.MESSAGE_CENTRAL_BASE_URL?.trim() || "https://cpaas.messagecentral.com"
  ).replace(/\/+$/, "");
  const directToken = process.env.MESSAGE_CENTRAL_AUTH_TOKEN?.trim();
  const customerId = process.env.MESSAGE_CENTRAL_CUSTOMER_ID?.trim();
  const base64Key = process.env.MESSAGE_CENTRAL_KEY?.trim();
  const plainPassword = process.env.MESSAGE_CENTRAL_PASSWORD?.trim();
  const email = process.env.MESSAGE_CENTRAL_EMAIL?.trim();

  const resolvedKey =
    base64Key || (plainPassword ? Buffer.from(plainPassword, "utf8").toString("base64") : "");

  const hasDirectToken =
    Boolean(directToken) && directToken !== "your_message_central_auth_token";
  const hasTokenCredentials =
    Boolean(customerId) &&
    Boolean(resolvedKey) &&
    customerId !== "your_customer_id" &&
    resolvedKey !== "your_base64_encoded_password";

  return {
    baseUrl,
    directToken,
    customerId,
    resolvedKey,
    email,
    hasDirectToken,
    hasTokenCredentials,
    isConfigured: hasDirectToken || hasTokenCredentials,
  };
}

async function getMessageCentralAuthToken(forceRefresh = false): Promise<string> {
  const {
    baseUrl,
    directToken,
    customerId,
    resolvedKey,
    email,
    hasDirectToken,
    hasTokenCredentials,
  } = getMessageCentralConfig();

  // Prefer cached or freshly generated JWT token when customerId + key/password are configured
  if (
    !forceRefresh &&
    globalThis._aquaMcTokenCache &&
    Date.now() - globalThis._aquaMcTokenCache.fetchedAt < TOKEN_CACHE_TTL_MS
  ) {
    return globalThis._aquaMcTokenCache.token;
  }

  if (!hasTokenCredentials || !customerId || !resolvedKey) {
    if (hasDirectToken && directToken) {
      return directToken;
    }
    throw new Error(
      "Message Central credentials are missing. Set MESSAGE_CENTRAL_CUSTOMER_ID and MESSAGE_CENTRAL_KEY / MESSAGE_CENTRAL_PASSWORD (or MESSAGE_CENTRAL_AUTH_TOKEN)."
    );
  }

  const params = new URLSearchParams({
    customerId,
    key: resolvedKey,
    scope: "NEW",
    country: "91",
  });
  if (email) {
    params.set("email", email);
  }

  const res = await fetch(`${baseUrl}/auth/v1/authentication/token?${params.toString()}`, {
    method: "GET",
    cache: "no-store",
  });

  const payload = (await res.json().catch(() => ({}))) as {
    status?: number;
    token?: string;
    message?: string;
  };

  if (!res.ok || !payload.token) {
    throw new Error(
      payload.message || `Failed to generate Message Central authToken (${res.status}).`
    );
  }

  globalThis._aquaMcTokenCache = {
    token: payload.token,
    fetchedAt: Date.now(),
  };

  return payload.token;
}

/**
 * Sends a 6-digit OTP via Message Central VerifyNow v3 API.
 * Falls back to a local dev preview OTP only when Message Central credentials
 * are unset and OTP_DEV_FALLBACK=true (or non-production environment).
 */
export async function sendOtpWithMessageCentral(
  tenDigitPhone: string,
  devFallbackOtp: string
): Promise<SendOtpResult> {
  const { baseUrl, isConfigured } = getMessageCentralConfig();

  if (!isConfigured) {
    const allowFallback =
      process.env.OTP_DEV_FALLBACK === "true" || process.env.NODE_ENV !== "production";

    if (allowFallback) {
      console.info(
        `[AquaSphere OTP Dev Preview] +91${tenDigitPhone} -> OTP: ${devFallbackOtp}`
      );
      return { provider: "dev-fallback", devOtp: devFallbackOtp };
    }

    throw new Error(
      "Message Central credentials are not configured on the server."
    );
  }

  const executeSend = async (authToken: string) => {
    const params = new URLSearchParams({
      countryCode: "91",
      flowType: "SMS",
      mobileNumber: tenDigitPhone,
      otpLength: "6",
    });

    return fetch(`${baseUrl}/verification/v3/send?${params.toString()}`, {
      method: "POST",
      headers: {
        authToken,
      },
      cache: "no-store",
    });
  };

  let token = await getMessageCentralAuthToken(false);
  let response = await executeSend(token);
  let payload = (await response.json().catch(() => ({}))) as {
    responseCode?: number;
    message?: string;
    data?: {
      verificationId?: string;
      responseCode?: string;
      errorMessage?: string | null;
    };
  };

  if (response.status === 401 || payload.responseCode === 401) {
    token = await getMessageCentralAuthToken(true);
    response = await executeSend(token);
    payload = (await response.json().catch(() => ({}))) as typeof payload;
  }

  if (
    !response.ok ||
    (payload.responseCode && payload.responseCode !== 200) ||
    !payload.data?.verificationId
  ) {
    throw new Error(
      payload.data?.errorMessage ||
        payload.message ||
        `Message Central send OTP failed (${response.status}).`
    );
  }

  return {
    provider: "messagecentral",
    verificationId: payload.data.verificationId,
  };
}

/**
 * Validates the user-entered OTP code against Message Central VerifyNow v3.
 * Only returns valid=true when Message Central strictly confirms VERIFICATION_COMPLETED
 * for the exact mobileNumber, verificationId, and code.
 */
export async function validateOtpWithMessageCentral(
  verificationId: string,
  tenDigitPhone: string,
  code: string
): Promise<ValidateOtpResult> {
  const { baseUrl } = getMessageCentralConfig();

  const executeValidate = async (authToken: string) => {
    const params = new URLSearchParams({
      countryCode: "91",
      mobileNumber: tenDigitPhone,
      verificationId,
      code,
    });

    return fetch(`${baseUrl}/verification/v3/validateOtp?${params.toString()}`, {
      method: "GET",
      headers: {
        authToken,
      },
      cache: "no-store",
    });
  };

  let token = await getMessageCentralAuthToken(false);
  let response = await executeValidate(token);
  let payload = (await response.json().catch(() => ({}))) as {
    responseCode?: number;
    message?: string;
    data?: {
      mobileNumber?: string;
      verificationStatus?: string;
      errorMessage?: string | null;
      responseCode?: string | number;
    };
  };

  if (response.status === 401 || payload.responseCode === 401) {
    token = await getMessageCentralAuthToken(true);
    response = await executeValidate(token);
    payload = (await response.json().catch(() => ({}))) as typeof payload;
  }

  const status = payload.data?.verificationStatus;
  const dataCode = String(payload.data?.responseCode ?? payload.responseCode ?? "");
  const returnedMobile = payload.data?.mobileNumber?.replace(/\D/g, "");
  const mobileMatches = !returnedMobile || returnedMobile.endsWith(tenDigitPhone);

  const isVerified =
    response.ok &&
    payload.responseCode === 200 &&
    dataCode === "200" &&
    status === "VERIFICATION_COMPLETED" &&
    payload.data?.errorMessage == null &&
    mobileMatches;

  if (!isVerified) {
    return {
      valid: false,
      errorMessage:
        payload.data?.errorMessage ||
        (payload.message && payload.message !== "SUCCESS" ? payload.message : undefined) ||
        "Incorrect or expired OTP. Please enter the exact OTP sent to your mobile.",
    };
  }

  return { valid: true };
}
