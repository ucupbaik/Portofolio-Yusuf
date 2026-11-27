import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getPortfolioData, savePortfolioData } from "@/lib/db";
import { PortfolioData } from "@/types/portfolio";

export async function GET() {
  try {
    const result = await getPortfolioData();
    return NextResponse.json(result);
  } catch (err) {
    console.error("GET /api/portfolio error:", err);
    return NextResponse.json(
      { error: "Gagal memuat data portofolio." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json(
        { error: "Akses ditolak. Silakan login terlebih dahulu." },
        { status: 401 }
      );
    }

    const body = (await request.json()) as { data?: PortfolioData };
    if (!body?.data || !body.data.hero || !body.data.about) {
      return NextResponse.json(
        { error: "Format data portofolio tidak valid." },
        { status: 400 }
      );
    }

    const result = await savePortfolioData(body.data);
    return NextResponse.json({
      ok: true,
      storage: result.storage,
      savedAt: new Date().toISOString(),
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan data portofolio.";
    console.error("PUT /api/portfolio error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

