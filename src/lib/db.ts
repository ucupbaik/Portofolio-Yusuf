import { neon } from "@neondatabase/serverless";
import fs from "fs";
import path from "path";
import { DEFAULT_PORTFOLIO_DATA } from "@/lib/default-data";
import { ContactMessage, PortfolioData } from "@/types/portfolio";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_PORTFOLIO_FILE = path.join(LOCAL_DATA_DIR, "portfolio.json");
const LOCAL_MESSAGES_FILE = path.join(LOCAL_DATA_DIR, "messages.json");

function getDatabaseUrl(): string | undefined {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.NEON_DATABASE_URL
  );
}

export function isPostgresConfigured(): boolean {
  return Boolean(getDatabaseUrl());
}

let schemaInitialized = false;

async function ensureSchema() {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl || schemaInitialized) return;

  const sql = neon(dbUrl);

  await sql`
    CREATE TABLE IF NOT EXISTS portfolio_content (
      id TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  schemaInitialized = true;
}

function readLocalPortfolio(): PortfolioData {
  try {
    if (fs.existsSync(LOCAL_PORTFOLIO_FILE)) {
      const raw = fs.readFileSync(LOCAL_PORTFOLIO_FILE, "utf8");
      return JSON.parse(raw) as PortfolioData;
    }
  } catch (err) {
    console.error("Failed reading local portfolio file:", err);
  }
  return DEFAULT_PORTFOLIO_DATA;
}

function writeLocalPortfolio(data: PortfolioData) {
  try {
    fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    fs.writeFileSync(LOCAL_PORTFOLIO_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Failed writing local portfolio file:", err);
    throw new Error("Gagal menyimpan data ke penyimpanan lokal.");
  }
}

function readLocalMessages(): ContactMessage[] {
  try {
    if (fs.existsSync(LOCAL_MESSAGES_FILE)) {
      const raw = fs.readFileSync(LOCAL_MESSAGES_FILE, "utf8");
      return JSON.parse(raw) as ContactMessage[];
    }
  } catch (err) {
    console.error("Failed reading local messages file:", err);
  }
  return [];
}

function writeLocalMessages(messages: ContactMessage[]) {
  try {
    fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    fs.writeFileSync(LOCAL_MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
  } catch (err) {
    console.error("Failed writing local messages file:", err);
  }
}

export async function getPortfolioData(): Promise<{
  data: PortfolioData;
  storage: "postgres" | "local";
}> {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    return { data: readLocalPortfolio(), storage: "local" };
  }

  try {
    await ensureSchema();
    const sql = neon(dbUrl);
    const rows = await sql`
      SELECT data FROM portfolio_content WHERE id = 'main' LIMIT 1
    `;

    if (rows.length === 0) {
      await sql`
        INSERT INTO portfolio_content (id, data, updated_at)
        VALUES ('main', ${JSON.stringify(DEFAULT_PORTFOLIO_DATA)}::jsonb, NOW())
        ON CONFLICT (id) DO NOTHING
      `;
      return { data: DEFAULT_PORTFOLIO_DATA, storage: "postgres" };
    }

    return { data: rows[0].data as PortfolioData, storage: "postgres" };
  } catch (err) {
    console.error("Postgres getPortfolioData error:", err);
    return { data: DEFAULT_PORTFOLIO_DATA, storage: "local" };
  }
}

export async function savePortfolioData(
  data: PortfolioData
): Promise<{ storage: "postgres" | "local" }> {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    if (process.env.VERCEL === "1") {
      throw new Error(
        "DATABASE_URL / POSTGRES_URL belum dikonfigurasi di Vercel. Tambahkan database Neon/Vercel Postgres terlebih dahulu."
      );
    }
    writeLocalPortfolio(data);
    return { storage: "local" };
  }

  await ensureSchema();
  const sql = neon(dbUrl);

  await sql`
    INSERT INTO portfolio_content (id, data, updated_at)
    VALUES ('main', ${JSON.stringify(data)}::jsonb, NOW())
    ON CONFLICT (id) DO UPDATE
    SET data = EXCLUDED.data, updated_at = NOW()
  `;

  return { storage: "postgres" };
}

export async function listContactMessages(): Promise<ContactMessage[]> {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    return readLocalMessages();
  }

  await ensureSchema();
  const sql = neon(dbUrl);
  const rows = await sql`
    SELECT id, name, email, subject, message, created_at
    FROM contact_messages
    ORDER BY created_at DESC
    LIMIT 100
  `;

  return rows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    email: String(r.email),
    subject: String(r.subject || ""),
    message: String(r.message),
    createdAt: new Date(String(r.created_at)).toISOString(),
  }));
}

export async function createContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ContactMessage> {
  const entry: ContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    subject: input.subject.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };

  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    if (process.env.VERCEL === "1") {
      throw new Error(
        "DATABASE_URL / POSTGRES_URL belum dikonfigurasi di Vercel."
      );
    }
    const list = readLocalMessages();
    list.unshift(entry);
    writeLocalMessages(list);
    return entry;
  }

  await ensureSchema();
  const sql = neon(dbUrl);
  await sql`
    INSERT INTO contact_messages (id, name, email, subject, message, created_at)
    VALUES (${entry.id}, ${entry.name}, ${entry.email}, ${entry.subject}, ${entry.message}, ${entry.createdAt})
  `;
  return entry;
}

export async function deleteContactMessage(id: string): Promise<void> {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl) {
    const list = readLocalMessages().filter((m) => m.id !== id);
    writeLocalMessages(list);
    return;
  }

  await ensureSchema();
  const sql = neon(dbUrl);
  await sql`DELETE FROM contact_messages WHERE id = ${id}`;
}

