"use client";

import React, { useEffect, useState } from "react";
import { ContactMessage, PortfolioData } from "@/types/portfolio";

interface CmsDashboardProps {
  initialData: PortfolioData;
  storageMode: "postgres" | "local";
  isDefaultCredentials: boolean;
  onClose: () => void;
  onSaved: (newData: PortfolioData) => void;
  onLogout: () => void;
}

type TabKey =
  | "overview"
  | "hero"
  | "about"
  | "experiences"
  | "skills"
  | "projects"
  | "organizations"
  | "education"
  | "certificates"
  | "gallery"
  | "instagram"
  | "contact"
  | "messages";

const TABS: { key: TabKey; label: string }[] = [
  { key: "overview", label: "Ringkasan" },
  { key: "hero", label: "Hero & Foto" },
  { key: "about", label: "Tentang & Fokus" },
  { key: "experiences", label: "Pengalaman" },
  { key: "skills", label: "Kemampuan" },
  { key: "projects", label: "Proyek & Acara" },
  { key: "organizations", label: "Organisasi" },
  { key: "education", label: "Pendidikan" },
  { key: "certificates", label: "Sertifikat" },
  { key: "gallery", label: "Galeri Foto" },
  { key: "instagram", label: "Instagram Journal" },
  { key: "contact", label: "Kontak" },
  { key: "messages", label: "Pesan Masuk" },
];

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak didukung."));
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        // Gunakan WebP (mendukung transparansi & jauh lebih ringan untuk Vercel 4.5MB limit)
        const webpUrl = canvas.toDataURL("image/webp", 0.78);
        if (webpUrl.startsWith("data:image/webp")) {
          resolve(webpUrl);
          return;
        }
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function CmsDashboard({
  initialData,
  storageMode,
  isDefaultCredentials,
  onClose,
  onSaved,
  onLogout,
}: CmsDashboardProps) {
  const [tab, setTab] = useState<TabKey>("overview");
  const [draft, setDraft] = useState<PortfolioData>(() =>
    structuredClone(initialData)
  );
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(true);

  useEffect(() => {
    if (tab !== "messages" && tab !== "overview") return;
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/messages");
        const json = res.ok ? await res.json() : { messages: [] };
        if (active) setMessages(json.messages || []);
      } catch {
        // ignore
      } finally {
        if (active) setLoadingMessages(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [tab]);

  async function handleSave() {
    setSaving(true);
    setStatusMsg("");
    setErrorMsg("");
    try {
      const payload = JSON.stringify({ data: draft });
      const sizeMb = new Blob([payload]).size / (1024 * 1024);
      if (sizeMb > 4.2) {
        setErrorMsg(
          `Total ukuran data (${sizeMb.toFixed(1)} MB) melebihi batas upload Vercel (4.5 MB). Gunakan URL gambar eksternal atau kurangi jumlah foto upload langsung.`
        );
        return;
      }

      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: payload,
      });

      const rawText = await res.text();
      let json: { error?: string; storage?: string } = {};
      try {
        json = JSON.parse(rawText);
      } catch {
        setErrorMsg(
          res.status === 413
            ? "Ukuran gambar terlalu besar untuk sekali simpan di Vercel (maksimal 4.5 MB)."
            : `Gagal menyimpan (HTTP ${res.status}).`
        );
        return;
      }

      if (!res.ok) {
        setErrorMsg(json.error || "Gagal menyimpan perubahan.");
        return;
      }
      setStatusMsg(
        `Perubahan tersimpan ke ${
          json.storage === "postgres" ? "PostgreSQL (Vercel)" : "penyimpanan lokal"
        } pada ${new Date().toLocaleTimeString("id-ID")}.`
      );
      onSaved(draft);
    } catch {
      setErrorMsg("Terjadi kesalahan jaringan saat menyimpan.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteMessage(id: string) {
    const res = await fetch(`/api/messages?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }
  }

  async function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onResult(dataUrl);
      setStatusMsg("Gambar berhasil diproses. Klik 'Simpan Perubahan' untuk menyimpan ke database.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal memproses gambar.");
    }
  }

  return (
    <section className="cms-dashboard" aria-label="Dashboard Pengelola CMS">
      <header className="cms-head">
        <div>
          <span className="eyebrow">Panel Pengelola Aktif</span>
          <h2>Dashboard Portofolio YH</h2>
          <p>
            Edit konten portofolio dan simpan langsung ke database. Perubahan
            otomatis tampil di halaman publik setelah disimpan.
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            className="btn btn-primary btn-small"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
          <button className="btn btn-small" onClick={onClose}>
            Lihat Halaman Publik
          </button>
          <button className="btn btn-small btn-danger" onClick={onLogout}>
            Keluar
          </button>
        </div>
      </header>

      {(statusMsg || errorMsg) && (
        <div
          style={{ maxWidth: 1240, margin: "0 auto 16px" }}
          className="login-alert"
        >
          {errorMsg ? (
            <span style={{ color: "#ff7d7d" }}>{errorMsg}</span>
          ) : (
            <span>{statusMsg}</span>
          )}
        </div>
      )}

      <div className="cms-stats">
        <article className="cms-stat">
          <small>Database</small>
          <strong>
            {storageMode === "postgres"
              ? "PostgreSQL Terhubung"
              : "Mode Lokal (JSON)"}
          </strong>
          <span>
            {storageMode === "postgres"
              ? "Siap produksi di Vercel"
              : "Set DATABASE_URL di Vercel untuk penyimpanan cloud"}
          </span>
        </article>
        <article className="cms-stat">
          <small>Konten</small>
          <strong>
            {draft.projects.length} Proyek · {draft.experiences.length}{" "}
            Pengalaman
          </strong>
          <span>
            {draft.gallery.length} Foto Galeri · {messages.length} Pesan Masuk
          </span>
        </article>
        <article className="cms-stat">
          <small>Keamanan</small>
          <strong>
            {isDefaultCredentials ? "Kredensial Default" : "Env Custom Aktif"}
          </strong>
          <span>
            {isDefaultCredentials
              ? "Disarankan set ADMIN_USERNAME & ADMIN_PASSWORD di Vercel"
              : "Dilindungi cookie HttpOnly JWT"}
          </span>
        </article>
      </div>

      <div className="cms-grid">
        <nav className="cms-nav" aria-label="Menu CMS">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              className={tab === t.key ? "active" : ""}
              onClick={() => setTab(t.key)}
            >
              {t.label}
              {t.key === "messages" && messages.length > 0
                ? ` (${messages.length})`
                : ""}
            </button>
          ))}
        </nav>

        <main className="cms-content">
          {tab === "overview" && (
            <div>
              <h3 style={{ marginTop: 0 }}>Ringkasan & Panduan Cepat</h3>
              <p style={{ color: "var(--muted)" }}>
                Pilih modul di sebelah kiri untuk mengubah isi portofolio. Setelah
                selesai mengedit, tekan tombol <b>Simpan Perubahan</b> di kanan
                atas agar tersimpan ke database.
              </p>
              {isDefaultCredentials && (
                <div className="login-alert">
                  <b>Catatan Keamanan:</b> Anda masih menggunakan kredensial
                  bawaan development. Sebelum atau saat deploy ke Vercel, atur{" "}
                  <code>ADMIN_USERNAME</code>, <code>ADMIN_PASSWORD</code>, dan{" "}
                  <code>CMS_JWT_SECRET</code> pada Environment Variables di
                  dashboard Vercel.
                </div>
              )}
              {storageMode === "local" && (
                <div className="login-alert">
                  <b>Info Database:</b> Saat ini aplikasi menggunakan
                  penyimpanan file lokal (<code>data/portfolio.json</code>)
                  karena <code>DATABASE_URL</code> / <code>POSTGRES_URL</code>{" "}
                  belum diset. Di Vercel, hubungkan <b>Neon Postgres</b> atau{" "}
                  <b>Vercel Postgres</b> agar semua perubahan tersimpan
                  permanen.
                </div>
              )}
            </div>
          )}

          {tab === "hero" && (
            <div>
              <h3 style={{ marginTop: 0 }}>Hero &amp; Foto Profil</h3>
              <div className="grid2">
                <div className="cms-field">
                  <label>Nama Baris 1</label>
                  <input
                    className="field-input"
                    value={draft.hero.headlineLine1}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, headlineLine1: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="cms-field">
                  <label>Nama Sorotan (Oranye)</label>
                  <input
                    className="field-input"
                    value={draft.hero.headlineHighlight}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: {
                          ...draft.hero,
                          headlineHighlight: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
              <div className="cms-field">
                <label>Deskripsi Singkat Hero</label>
                <textarea
                  className="field-textarea"
                  rows={3}
                  value={draft.hero.description}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, description: e.target.value },
                    })
                  }
                />
              </div>
              <div className="cms-field">
                <label>URL File CV (opsional, untuk tombol Download CV)</label>
                <input
                  className="field-input"
                  placeholder="Kosongkan untuk pakai CV bawaan (/cv/CV_Muhammad_Yusuf_Habibi.pdf)"
                  value={
                    draft.links?.find((l) =>
                      l.title.toLowerCase().includes("cv")
                    )?.url || ""
                  }
                  onChange={(e) => {
                    const url = e.target.value;
                    const existing = draft.links || [];
                    const idx = existing.findIndex((l) =>
                      l.title.toLowerCase().includes("cv")
                    );
                    const nextLinks = [...existing];
                    if (idx >= 0) {
                      nextLinks[idx] = { ...nextLinks[idx], url };
                    } else {
                      nextLinks.push({
                        id: "link-cv",
                        title: "CV",
                        subtitle: "Curriculum Vitae",
                        url,
                      });
                    }
                    setDraft({ ...draft, links: nextLinks });
                  }}
                />
              </div>
              <div className="grid2">
                <div className="cms-field">
                  <label>Label Nama di Foto</label>
                  <input
                    className="field-input"
                    value={draft.hero.photoName}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, photoName: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="cms-field">
                  <label>Tagline di Foto</label>
                  <input
                    className="field-input"
                    value={draft.hero.photoTagline}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, photoTagline: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="cms-field">
                <label>URL Foto Profil atau Unggah Gambar Baru</label>
                <input
                  className="field-input"
                  value={draft.hero.photoUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, photoUrl: e.target.value },
                    })
                  }
                />
                <input
                  type="file"
                  accept="image/*"
                  style={{ marginTop: 8 }}
                  onChange={(e) =>
                    handleImageUpload(e, (url) =>
                      setDraft((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, photoUrl: url },
                      }))
                    )
                  }
                />
              </div>
            </div>
          )}

          {tab === "about" && (
            <div>
              <h3 style={{ marginTop: 0 }}>Tentang &amp; Fokus Pekerjaan</h3>
              <div className="cms-field">
                <label>Cerita Singkat (Paragraf 1)</label>
                <textarea
                  className="field-textarea"
                  rows={4}
                  value={draft.about.profileParagraph1}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: {
                        ...draft.about,
                        profileParagraph1: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div className="cms-field">
                <label>Cerita Singkat (Paragraf 2)</label>
                <textarea
                  className="field-textarea"
                  rows={3}
                  value={draft.about.profileParagraph2}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: {
                        ...draft.about,
                        profileParagraph2: e.target.value,
                      },
                    })
                  }
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  margin: "18px 0 10px",
                }}
              >
                <h4 style={{ margin: 0 }}>Fokus Pekerjaan</h4>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      about: {
                        ...draft.about,
                        focusItems: [
                          ...draft.about.focusItems,
                          { title: "Fokus Baru", description: "Penjelasan..." },
                        ],
                      },
                    })
                  }
                >
                  + Tambah Fokus
                </button>
              </div>
              {draft.about.focusItems.map((fi, idx) => (
                <div className="cms-item-card" key={idx}>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Judul Fokus</label>
                      <input
                        className="field-input"
                        value={fi.title}
                        onChange={(e) => {
                          const next = [...draft.about.focusItems];
                          next[idx] = { ...fi, title: e.target.value };
                          setDraft({
                            ...draft,
                            about: { ...draft.about, focusItems: next },
                          });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Deskripsi</label>
                      <input
                        className="field-input"
                        value={fi.description}
                        onChange={(e) => {
                          const next = [...draft.about.focusItems];
                          next[idx] = { ...fi, description: e.target.value };
                          setDraft({
                            ...draft,
                            about: { ...draft.about, focusItems: next },
                          });
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        about: {
                          ...draft.about,
                          focusItems: draft.about.focusItems.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      })
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "experiences" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <h3 style={{ margin: 0 }}>Pengalaman Profesional</h3>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      experiences: [
                        {
                          id: `exp-${Date.now()}`,
                          date: "2026 · PERAN BARU",
                          organization: "Nama Instansi / Perusahaan",
                          role: "Posisi / Peran",
                          description: "Deskripsi tanggung jawab dan hasil.",
                        },
                        ...draft.experiences,
                      ],
                    })
                  }
                >
                  + Tambah Pengalaman
                </button>
              </div>
              {draft.experiences.map((exp, idx) => (
                <div className="cms-item-card" key={exp.id}>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Periode & Tipe</label>
                      <input
                        className="field-input"
                        value={exp.date}
                        onChange={(e) => {
                          const next = [...draft.experiences];
                          next[idx] = { ...exp, date: e.target.value };
                          setDraft({ ...draft, experiences: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Instansi / Perusahaan</label>
                      <input
                        className="field-input"
                        value={exp.organization}
                        onChange={(e) => {
                          const next = [...draft.experiences];
                          next[idx] = { ...exp, organization: e.target.value };
                          setDraft({ ...draft, experiences: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>Peran / Jabatan</label>
                    <input
                      className="field-input"
                      value={exp.role}
                      onChange={(e) => {
                        const next = [...draft.experiences];
                        next[idx] = { ...exp, role: e.target.value };
                        setDraft({ ...draft, experiences: next });
                      }}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Deskripsi</label>
                    <textarea
                      className="field-textarea"
                      rows={3}
                      value={exp.description}
                      onChange={(e) => {
                        const next = [...draft.experiences];
                        next[idx] = { ...exp, description: e.target.value };
                        setDraft({ ...draft, experiences: next });
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        experiences: draft.experiences.filter(
                          (item) => item.id !== exp.id
                        ),
                      })
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "skills" && (
            <div>
              <h3 style={{ marginTop: 0 }}>Kemampuan Teknis &amp; Personal</h3>
              {draft.skillGroups.map((sg, idx) => (
                <div className="cms-item-card" key={sg.id}>
                  <div className="cms-field">
                    <label>Kategori Kemampuan</label>
                    <input
                      className="field-input"
                      value={sg.title}
                      onChange={(e) => {
                        const next = [...draft.skillGroups];
                        next[idx] = { ...sg, title: e.target.value };
                        setDraft({ ...draft, skillGroups: next });
                      }}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Daftar Kemampuan (pisahkan dengan koma)</label>
                    <textarea
                      className="field-textarea"
                      rows={2}
                      value={sg.items.join(", ")}
                      onChange={(e) => {
                        const next = [...draft.skillGroups];
                        next[idx] = {
                          ...sg,
                          items: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setDraft({ ...draft, skillGroups: next });
                      }}
                    />
                  </div>
                </div>
              ))}
              <div className="cms-item-card">
                <div className="cms-field">
                  <label>
                    Kemampuan Personal &amp; Bahasa (pisahkan dengan koma)
                  </label>
                  <textarea
                    className="field-textarea"
                    rows={2}
                    value={draft.personalSkills.join(", ")}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        personalSkills: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {tab === "projects" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <h3 style={{ margin: 0 }}>Proyek & Acara Terpilih</h3>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      projects: [
                        {
                          id: `proj-${Date.now()}`,
                          badgeTitle: "PROYEK BARU",
                          badgeSubtitle: "Kategori acara",
                          meta: "2026",
                          title: "Judul Proyek Baru",
                          summary: "Ringkasan singkat proyek.",
                          role: "Peran dalam proyek",
                          responsibility: "Tanggung jawab utama.",
                          challenge: "Tantangan di lapangan.",
                          approach: "Pendekatan dan solusi.",
                        },
                        ...draft.projects,
                      ],
                    })
                  }
                >
                  + Tambah Proyek
                </button>
              </div>
              {draft.projects.map((proj, idx) => (
                <div className="cms-item-card" key={proj.id}>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Judul Proyek</label>
                      <input
                        className="field-input"
                        value={proj.title}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = { ...proj, title: e.target.value };
                          setDraft({ ...draft, projects: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Meta (Waktu / Lokasi)</label>
                      <input
                        className="field-input"
                        value={proj.meta}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = { ...proj, meta: e.target.value };
                          setDraft({ ...draft, projects: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Label Cover</label>
                      <input
                        className="field-input"
                        value={proj.badgeTitle}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = { ...proj, badgeTitle: e.target.value };
                          setDraft({ ...draft, projects: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Sub-label Cover</label>
                      <input
                        className="field-input"
                        value={proj.badgeSubtitle}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = {
                            ...proj,
                            badgeSubtitle: e.target.value,
                          };
                          setDraft({ ...draft, projects: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>Ringkasan Kartu</label>
                    <textarea
                      className="field-textarea"
                      rows={2}
                      value={proj.summary}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, summary: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Peran</label>
                    <input
                      className="field-input"
                      value={proj.role}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, role: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Tanggung Jawab</label>
                    <textarea
                      className="field-textarea"
                      rows={2}
                      value={proj.responsibility}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, responsibility: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                    />
                  </div>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Tantangan</label>
                      <textarea
                        className="field-textarea"
                        rows={2}
                        value={proj.challenge}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = { ...proj, challenge: e.target.value };
                          setDraft({ ...draft, projects: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Pendekatan & Pelaksanaan</label>
                      <textarea
                        className="field-textarea"
                        rows={2}
                        value={proj.approach}
                        onChange={(e) => {
                          const next = [...draft.projects];
                          next[idx] = { ...proj, approach: e.target.value };
                          setDraft({ ...draft, projects: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>Foto Dokumentasi Proyek (URL atau Unggah)</label>
                    <input
                      className="field-input"
                      placeholder="https://... atau unggah file di bawah"
                      value={proj.imageUrl || ""}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, imageUrl: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      style={{ marginTop: 8 }}
                      onChange={(e) =>
                        handleImageUpload(e, (url) => {
                          setDraft((prev) => {
                            const next = [...prev.projects];
                            next[idx] = { ...next[idx], imageUrl: url };
                            return { ...prev, projects: next };
                          });
                        })
                      }
                    />
                    {proj.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={proj.imageUrl}
                        alt={proj.title}
                        style={{
                          marginTop: 8,
                          width: 140,
                          height: 88,
                          objectFit: "cover",
                          borderRadius: 10,
                          border: "1px solid var(--line)",
                        }}
                      />
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        projects: draft.projects.filter(
                          (item) => item.id !== proj.id
                        ),
                      })
                    }
                  >
                    Hapus Proyek
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "organizations" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <h3 style={{ margin: 0 }}>Organisasi & Kepanitiaan</h3>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      organizations: [
                        {
                          id: `org-${Date.now()}`,
                          date: "2026",
                          organization: "Nama Organisasi",
                          role: "Jabatan",
                          description: "Deskripsi peran.",
                        },
                        ...draft.organizations,
                      ],
                    })
                  }
                >
                  + Tambah Organisasi
                </button>
              </div>
              {draft.organizations.map((org, idx) => (
                <div className="cms-item-card" key={org.id}>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Periode</label>
                      <input
                        className="field-input"
                        value={org.date}
                        onChange={(e) => {
                          const next = [...draft.organizations];
                          next[idx] = { ...org, date: e.target.value };
                          setDraft({ ...draft, organizations: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Nama Organisasi</label>
                      <input
                        className="field-input"
                        value={org.organization}
                        onChange={(e) => {
                          const next = [...draft.organizations];
                          next[idx] = { ...org, organization: e.target.value };
                          setDraft({ ...draft, organizations: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>Jabatan</label>
                    <input
                      className="field-input"
                      value={org.role}
                      onChange={(e) => {
                        const next = [...draft.organizations];
                        next[idx] = { ...org, role: e.target.value };
                        setDraft({ ...draft, organizations: next });
                      }}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Deskripsi</label>
                    <textarea
                      className="field-textarea"
                      rows={2}
                      value={org.description}
                      onChange={(e) => {
                        const next = [...draft.organizations];
                        next[idx] = { ...org, description: e.target.value };
                        setDraft({ ...draft, organizations: next });
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        organizations: draft.organizations.filter(
                          (item) => item.id !== org.id
                        ),
                      })
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "gallery" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <h3 style={{ margin: 0 }}>Galeri Dokumentasi</h3>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      gallery: [
                        ...draft.gallery,
                        {
                          id: `gal-${Date.now()}`,
                          caption: "Dokumentasi kegiatan baru",
                          alt: "Foto kegiatan",
                          imageUrl: "",
                        },
                      ],
                    })
                  }
                >
                  + Tambah Item Galeri
                </button>
              </div>
              {draft.gallery.map((item, idx) => (
                <div className="cms-item-card" key={item.id}>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Caption</label>
                      <input
                        className="field-input"
                        value={item.caption}
                        onChange={(e) => {
                          const next = [...draft.gallery];
                          next[idx] = { ...item, caption: e.target.value };
                          setDraft({ ...draft, gallery: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Alt Text</label>
                      <input
                        className="field-input"
                        value={item.alt}
                        onChange={(e) => {
                          const next = [...draft.gallery];
                          next[idx] = { ...item, alt: e.target.value };
                          setDraft({ ...draft, gallery: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>URL Gambar atau Unggah Foto</label>
                    <input
                      className="field-input"
                      placeholder="https://... atau unggah file di bawah"
                      value={item.imageUrl || ""}
                      onChange={(e) => {
                        const next = [...draft.gallery];
                        next[idx] = { ...item, imageUrl: e.target.value };
                        setDraft({ ...draft, gallery: next });
                      }}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      style={{ marginTop: 8 }}
                      onChange={(e) =>
                        handleImageUpload(e, (url) => {
                          const next = [...draft.gallery];
                          next[idx] = { ...item, imageUrl: url };
                          setDraft({ ...draft, gallery: next });
                        })
                      }
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        gallery: draft.gallery.filter((g) => g.id !== item.id),
                      })
                    }
                  >
                    Hapus Foto
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "certificates" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <h3 style={{ margin: 0 }}>Sertifikat &amp; Penugasan</h3>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      certificates: [
                        ...draft.certificates,
                        {
                          id: `cert-${Date.now()}`,
                          icon: "CERT",
                          title: "Sertifikat Baru",
                          subtitle: "Penerbit · 01 Januari 2026",
                          meta: "01 Januari 2026",
                          detail: "Keterangan detail sertifikat.",
                          imageUrl: "",
                          documentUrl: "",
                        },
                      ],
                    })
                  }
                >
                  + Tambah Sertifikat
                </button>
              </div>
              {draft.certificates.map((cert, idx) => (
                <div className="cms-item-card" key={cert.id}>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Judul Sertifikat</label>
                      <input
                        className="field-input"
                        value={cert.title}
                        onChange={(e) => {
                          const next = [...draft.certificates];
                          next[idx] = { ...cert, title: e.target.value };
                          setDraft({ ...draft, certificates: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Tanggal / Meta (DD Bulan YYYY)</label>
                      <input
                        className="field-input"
                        value={cert.meta}
                        onChange={(e) => {
                          const next = [...draft.certificates];
                          next[idx] = { ...cert, meta: e.target.value };
                          setDraft({ ...draft, certificates: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>Subjudul Kartu</label>
                    <input
                      className="field-input"
                      value={cert.subtitle}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, subtitle: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Detail Popup</label>
                    <textarea
                      className="field-textarea"
                      rows={2}
                      value={cert.detail}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, detail: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                    />
                  </div>
                  <div className="cms-field">
                    <label>
                      Gambar Sertifikat (URL atau Unggah untuk Card Overlay)
                    </label>
                    <input
                      className="field-input"
                      placeholder="https://... atau unggah file di bawah"
                      value={cert.imageUrl || ""}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, imageUrl: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      style={{ marginTop: 8 }}
                      onChange={(e) =>
                        handleImageUpload(e, (url) => {
                          const next = [...draft.certificates];
                          next[idx] = { ...cert, imageUrl: url };
                          setDraft({ ...draft, certificates: next });
                        })
                      }
                    />
                  </div>
                  <div className="cms-field">
                    <label>Tautan Dokumen / Sertifikat (opsional)</label>
                    <input
                      className="field-input"
                      placeholder="https://..."
                      value={cert.documentUrl || ""}
                      onChange={(e) => {
                        const next = [...draft.certificates];
                        next[idx] = { ...cert, documentUrl: e.target.value };
                        setDraft({ ...draft, certificates: next });
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        certificates: draft.certificates.filter(
                          (c) => c.id !== cert.id
                        ),
                      })
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "instagram" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <h3 style={{ margin: 0 }}>Instagram Journal (Bisa Diurutkan)</h3>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      instagram: [
                        ...draft.instagram,
                        {
                          id: `ig-${Date.now()}`,
                          title: "Momen Baru",
                          caption: "Deskripsi singkat postingan Instagram.",
                          url: "https://www.instagram.com/",
                          coverUrl: "",
                        },
                      ],
                    })
                  }
                >
                  + Tambah Postingan
                </button>
              </div>
              {draft.instagram.map((ig, idx) => (
                <div className="cms-item-card" key={ig.id}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 10,
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        color: "var(--orange)",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                      }}
                    >
                      Urutan #{idx + 1}
                    </span>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        type="button"
                        className="btn btn-small"
                        disabled={idx === 0}
                        onClick={() => {
                          if (idx === 0) return;
                          const next = [...draft.instagram];
                          [next[idx - 1], next[idx]] = [
                            next[idx],
                            next[idx - 1],
                          ];
                          setDraft({ ...draft, instagram: next });
                        }}
                      >
                        ↑ Naik
                      </button>
                      <button
                        type="button"
                        className="btn btn-small"
                        disabled={idx === draft.instagram.length - 1}
                        onClick={() => {
                          if (idx === draft.instagram.length - 1) return;
                          const next = [...draft.instagram];
                          [next[idx], next[idx + 1]] = [
                            next[idx + 1],
                            next[idx],
                          ];
                          setDraft({ ...draft, instagram: next });
                        }}
                      >
                        ↓ Turun
                      </button>
                    </div>
                  </div>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Judul</label>
                      <input
                        className="field-input"
                        value={ig.title}
                        onChange={(e) => {
                          const next = [...draft.instagram];
                          next[idx] = { ...ig, title: e.target.value };
                          setDraft({ ...draft, instagram: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>URL Postingan Instagram</label>
                      <input
                        className="field-input"
                        value={ig.url}
                        onChange={(e) => {
                          const next = [...draft.instagram];
                          next[idx] = { ...ig, url: e.target.value };
                          setDraft({ ...draft, instagram: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>Caption</label>
                    <textarea
                      className="field-textarea"
                      rows={2}
                      value={ig.caption}
                      onChange={(e) => {
                        const next = [...draft.instagram];
                        next[idx] = { ...ig, caption: e.target.value };
                        setDraft({ ...draft, instagram: next });
                      }}
                    />
                  </div>
                  <div className="cms-field">
                    <label>Cover Gambar (URL atau Unggah)</label>
                    <input
                      className="field-input"
                      value={ig.coverUrl || ""}
                      onChange={(e) => {
                        const next = [...draft.instagram];
                        next[idx] = { ...ig, coverUrl: e.target.value };
                        setDraft({ ...draft, instagram: next });
                      }}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      style={{ marginTop: 8 }}
                      onChange={(e) =>
                        handleImageUpload(e, (url) => {
                          const next = [...draft.instagram];
                          next[idx] = { ...ig, coverUrl: url };
                          setDraft({ ...draft, instagram: next });
                        })
                      }
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-small btn-danger"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        instagram: draft.instagram.filter(
                          (item) => item.id !== ig.id
                        ),
                      })
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "education" && (
            <div>
              <h3 style={{ marginTop: 0 }}>Pendidikan</h3>
              {draft.educations.map((edu, idx) => (
                <div className="cms-item-card" key={edu.id}>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Periode</label>
                      <input
                        className="field-input"
                        value={edu.period}
                        onChange={(e) => {
                          const next = [...draft.educations];
                          next[idx] = { ...edu, period: e.target.value };
                          setDraft({ ...draft, educations: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Institusi</label>
                      <input
                        className="field-input"
                        value={edu.institution}
                        onChange={(e) => {
                          const next = [...draft.educations];
                          next[idx] = { ...edu, institution: e.target.value };
                          setDraft({ ...draft, educations: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Program / Jurusan</label>
                      <input
                        className="field-input"
                        value={edu.program}
                        onChange={(e) => {
                          const next = [...draft.educations];
                          next[idx] = { ...edu, program: e.target.value };
                          setDraft({ ...draft, educations: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>IPK / Nilai (opsional)</label>
                      <input
                        className="field-input"
                        value={edu.gpa || ""}
                        onChange={(e) => {
                          const next = [...draft.educations];
                          next[idx] = { ...edu, gpa: e.target.value };
                          setDraft({ ...draft, educations: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="cms-field">
                    <label>Logo Siluet Institusi (URL atau Unggah PNG/JPG)</label>
                    <input
                      className="field-input"
                      placeholder="https://... atau unggah file di bawah"
                      value={edu.logoUrl || ""}
                      onChange={(e) => {
                        const next = [...draft.educations];
                        next[idx] = { ...edu, logoUrl: e.target.value };
                        setDraft({ ...draft, educations: next });
                      }}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      style={{ marginTop: 8 }}
                      onChange={(e) =>
                        handleImageUpload(e, (url) => {
                          const next = [...draft.educations];
                          next[idx] = { ...edu, logoUrl: url };
                          setDraft({ ...draft, educations: next });
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "contact" && (
            <div>
              <h3 style={{ marginTop: 0 }}>Kontak &amp; Sosial Media</h3>
              <div className="cms-field">
                <label>Judul Kontak</label>
                <input
                  className="field-input"
                  value={draft.contact.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, title: e.target.value },
                    })
                  }
                />
              </div>
              <div className="cms-field">
                <label>Deskripsi Ajakan Kontak</label>
                <textarea
                  className="field-textarea"
                  rows={2}
                  value={draft.contact.intro}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, intro: e.target.value },
                    })
                  }
                />
              </div>
              <div className="cms-field">
                <label>Email</label>
                <input
                  className="field-input"
                  value={draft.contact.email}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, email: e.target.value },
                    })
                  }
                />
              </div>
              <div className="grid2">
                <div className="cms-field">
                  <label>Nomor / Username WhatsApp</label>
                  <input
                    className="field-input"
                    value={draft.contact.whatsappLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          whatsappLabel: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="cms-field">
                  <label>URL WhatsApp</label>
                  <input
                    className="field-input"
                    value={draft.contact.whatsappUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          whatsappUrl: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid2">
                <div className="cms-field">
                  <label>Nama / Username LinkedIn</label>
                  <input
                    className="field-input"
                    value={draft.contact.linkedinLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          linkedinLabel: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="cms-field">
                  <label>URL LinkedIn</label>
                  <input
                    className="field-input"
                    value={draft.contact.linkedinUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          linkedinUrl: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid2">
                <div className="cms-field">
                  <label>Username Instagram</label>
                  <input
                    className="field-input"
                    value={draft.contact.instagramLabel}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          instagramLabel: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="cms-field">
                  <label>URL Instagram</label>
                  <input
                    className="field-input"
                    value={draft.contact.instagramUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: {
                          ...draft.contact,
                          instagramUrl: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {tab === "messages" && (
            <div>
              <h3 style={{ marginTop: 0 }}>Pesan Masuk dari Pengunjung</h3>
              {loadingMessages ? (
                <p style={{ color: "var(--muted)" }}>Memuat pesan...</p>
              ) : messages.length === 0 ? (
                <p style={{ color: "var(--muted)" }}>
                  Belum ada pesan yang masuk.
                </p>
              ) : (
                messages.map((m) => (
                  <div className="cms-item-card" key={m.id}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 12,
                        alignItems: "flex-start",
                      }}
                    >
                      <div>
                        <strong>{m.name}</strong>{" "}
                        <span style={{ color: "var(--muted)", fontSize: ".85rem" }}>
                          ({m.email})
                        </span>
                        <div
                          style={{
                            color: "var(--orange)",
                            fontSize: ".82rem",
                            marginTop: 4,
                          }}
                        >
                          {m.subject || "Tanpa subjek"} ·{" "}
                          {new Date(m.createdAt).toLocaleString("id-ID")}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-small btn-danger"
                        onClick={() => handleDeleteMessage(m.id)}
                      >
                        Hapus
                      </button>
                    </div>
                    <p style={{ marginTop: 10, marginBottom: 0 }}>{m.message}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>
    </section>
  );
}

