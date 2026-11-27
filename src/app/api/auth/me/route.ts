import { NextResponse } from "next/server";
import { getAdminCredentials, getCurrentAdmin } from "@/lib/auth";
import { isPostgresConfigured } from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  const creds = getAdminCredentials();

  return NextResponse.json({
    authenticated: Boolean(admin),
    user: admin,
    storage: isPostgresConfigured() ? "postgres" : "local",
    isDefaultCredentials: creds.isDefault,
  });
}

