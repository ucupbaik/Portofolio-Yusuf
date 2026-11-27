import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import {
  createContactMessage,
  deleteContactMessage,
  listContactMessages,
} from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }

  try {
    const messages = await listContactMessages();
    return NextResponse.json({ messages });
  } catch (err) {
    console.error("GET /api/messages error:", err);
    return NextResponse.json(
      { error: "Gagal mengambil pesan." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Nama, email, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    const saved = await createContactMessage({ name, email, subject, message });
    return NextResponse.json({ ok: true, message: saved }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal mengirim pesan.";
    console.error("POST /api/messages error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID pesan diperlukan." }, { status: 400 });
    }
    await deleteContactMessage(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/messages error:", err);
    return NextResponse.json(
      { error: "Gagal menghapus pesan." },
      { status: 500 }
    );
  }
}

