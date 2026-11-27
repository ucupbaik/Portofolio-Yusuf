import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "yh_cms_session";

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.CMS_JWT_SECRET ||
    process.env.AUTH_SECRET ||
    "dev-only-secret-change-in-vercel-env-min-32-chars";
  return new TextEncoder().encode(secret);
}

export function getAdminCredentials(): {
  username: string;
  password: string;
  isDefault: boolean;
} {
  const envUser = process.env.ADMIN_USERNAME;
  const envPass = process.env.ADMIN_PASSWORD;

  if (envUser && envPass) {
    return { username: envUser, password: envPass, isDefault: false };
  }

  return {
    username: envUser || "admin",
    password: envPass || "yusuf2026",
    isDefault: true,
  };
}

export async function createSessionToken(username: string): Promise<string> {
  return await new SignJWT({ sub: username, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function verifySessionToken(
  token: string
): Promise<{ username: string; role: string } | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (typeof payload.sub !== "string") return null;
    return {
      username: payload.sub,
      role: typeof payload.role === "string" ? payload.role : "admin",
    };
  } catch {
    return null;
  }
}

export async function getCurrentAdmin(): Promise<{
  username: string;
  role: string;
} | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

