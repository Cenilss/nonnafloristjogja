import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE_NAME = "nonna_admin_session";

function getSecret(): string {
  return process.env.AUTH_SECRET || "fallback-dev-secret-change-this-in-vercel-32chars";
}

export function createSessionToken(): string {
  const payload = `admin:${Date.now()}`;
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  return Buffer.from(`${payload}:${sig}`).toString("base64url");
}

export function verifySessionToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return false;
    const [role, timestamp, sig] = parts;
    if (role !== "admin") return false;
    const ageMs = Date.now() - Number(timestamp);
    if (Number.isNaN(ageMs) || ageMs > 7 * 24 * 60 * 60 * 1000) return false;

    const expectedSig = crypto
      .createHmac("sha256", getSecret())
      .update(`${role}:${timestamp}`)
      .digest("hex");

    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig));
  } catch {
    return false;
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(COOKIE_NAME);
  if (!cookie?.value) return false;
  return verifySessionToken(cookie.value);
}

export function getSessionCookieName(): string {
  return COOKIE_NAME;
}
