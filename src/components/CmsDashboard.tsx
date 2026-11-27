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
  | "projects"
  | "organizations"
  | "gallery"
  | "certificates"
  | "links"
  | "instagram"
  | "education"
  | "contact"
  | "messages";

const TABS: { key: TabKey; label: string }[] = [
  { key: "overview", label: "Ringkasan" },
  { key: "hero", label: "Profil & Hero" },
  { key: "about", label: "Tentang Saya" },
  { key: "experiences", label: "Pengalaman" },
  { key: "projects", label: "Proyek & Kegiatan" },
  { key: "organizations", label: "Organisasi" },
  { key: "gallery", label: "Galeri Foto" },
  { key: "certificates", label: "Sertifikat" },
  { key: "links", label: "Tautan" },
  { key: "instagram", label: "Instagram" },
  { key: "education", label: "Pendidikan" },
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
        const maxDim = 1280;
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
        resolve(canvas.toDataURL("image/jpeg", 0.82));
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
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: draft }),
      });
      const json = await res.json();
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
          <span className="eyebrow">CMS · Panel Pengelola Aktif</span>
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
              <h3 style={{ marginTop: 0 }}>Profil & Hero</h3>
              <div className="cms-field">
                <label>Badge Status</label>
                <input
                  className="field-input"
                  value={draft.hero.status}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, status: e.target.value },
                    })
                  }
                />
              </div>
              <div className="cms-field">
                <label>Eyebrow (Nama & Lokasi)</label>
                <input
                  className="field-input"
                  value={draft.hero.eyebrow}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, eyebrow: e.target.value },
                    })
                  }
                />
              </div>
              <div className="grid2">
                <div className="cms-field">
                  <label>Headline Baris 1</label>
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
                  <label>Headline Sorotan (Oranye)</label>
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
                <label>Headline Baris 3</label>
                <input
                  className="field-input"
                  value={draft.hero.headlineLine2}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, headlineLine2: e.target.value },
                    })
                  }
                />
              </div>
              <div className="cms-field">
                <label>Deskripsi Hero</label>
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
              <h3 style={{ marginTop: 0 }}>Tentang Saya</h3>
              <div className="cms-field">
                <label>Judul Bagian</label>
                <input
                  className="field-input"
                  value={draft.about.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: { ...draft.about, title: e.target.value },
                    })
                  }
                />
              </div>
              <div className="cms-field">
                <label>Intro</label>
                <textarea
                  className="field-textarea"
                  rows={2}
                  value={draft.about.intro}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      about: { ...draft.about, intro: e.target.value },
                    })
                  }
                />
              </div>
              <div className="cms-field">
                <label>Profil Profesional (Paragraf 1)</label>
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
                <label>Profil Profesional (Paragraf 2)</label>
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
                          const next = [...draft.projects];
                          next[idx] = { ...proj, imageUrl: url };
                          setDraft({ ...draft, projects: next });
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
                <h3 style={{ margin: 0 }}>Sertifikat & Penugasan</h3>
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
                          icon: "NEW",
                          title: "Sertifikat Baru",
                          subtitle: "Penerbit · Tahun",
                          meta: "Tahun",
                          detail: "Keterangan detail sertifikat.",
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
                      <label>Kode Ikon (max 3-4 huruf)</label>
                      <input
                        className="field-input"
                        value={cert.icon}
                        onChange={(e) => {
                          const next = [...draft.certificates];
                          next[idx] = { ...cert, icon: e.target.value };
                          setDraft({ ...draft, certificates: next });
                        }}
                      />
                    </div>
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
                    <label>Gambar Sertifikat (URL atau Unggah untuk Card Overlay)</label>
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

          {tab === "links" && (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <h3 style={{ margin: 0 }}>Tautan Pilihan</h3>
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      links: [
                        ...draft.links,
                        {
                          id: `link-${Date.now()}`,
                          title: "Tautan Baru",
                          subtitle: "Deskripsi singkat",
                          url: "https://",
                          buttonLabel: "Buka tautan ↗",
                        },
                      ],
                    })
                  }
                >
                  + Tambah Tautan
                </button>
              </div>
              {draft.links.map((lk, idx) => (
                <div className="cms-item-card" key={lk.id}>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>Judul</label>
                      <input
                        className="field-input"
                        value={lk.title}
                        onChange={(e) => {
                          const next = [...draft.links];
                          next[idx] = { ...lk, title: e.target.value };
                          setDraft({ ...draft, links: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Subjudul</label>
                      <input
                        className="field-input"
                        value={lk.subtitle}
                        onChange={(e) => {
                          const next = [...draft.links];
                          next[idx] = { ...lk, subtitle: e.target.value };
                          setDraft({ ...draft, links: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid2">
                    <div className="cms-field">
                      <label>URL Tujuan</label>
                      <input
                        className="field-input"
                        placeholder="https://... atau mailto:..."
                        value={lk.url || ""}
                        onChange={(e) => {
                          const next = [...draft.links];
                          next[idx] = { ...lk, url: e.target.value };
                          setDraft({ ...draft, links: next });
                        }}
                      />
                    </div>
                    <div className="cms-field">
                      <label>Teks Tombol</label>
                      <input
                        className="field-input"
                        value={lk.buttonLabel || "Buka tautan ↗"}
                        onChange={(e) => {
                          const next = [...draft.links];
                          next[idx] = { ...lk, buttonLabel: e.target.value };
                          setDraft({ ...draft, links: next });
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
                        links: draft.links.filter((l) => l.id !== lk.id),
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
                <h3 style={{ margin: 0 }}>Instagram Journal</h3>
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
                </div>
              ))}
            </div>
          )}

          {tab === "contact" && (
            <div>
              <h3 style={{ marginTop: 0 }}>Kontak & Sosial Media</h3>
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
              <div className="cms-field">
                <label>URL WhatsApp</label>
                <input
                  className="field-input"
                  value={draft.contact.whatsappUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, whatsappUrl: e.target.value },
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
                      contact: { ...draft.contact, linkedinUrl: e.target.value },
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

