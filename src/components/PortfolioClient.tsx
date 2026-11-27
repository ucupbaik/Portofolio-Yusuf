"use client";

import React, { useEffect, useState } from "react";
import {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  GalleryItem,
  OrganizationItem,
  PortfolioData,
  ProjectItem,
} from "@/types/portfolio";
import CmsDashboard from "./CmsDashboard";

const SKILL_ICON_MAP: Record<string, string> = {
  "Multi-camera": "MC",
  "Video switching": "VS",
  "Live streaming": "▶",
  "OBS Studio": "OBS",
  vMix: "vM",
  Wirecast: "W",
  Encoding: "ENC",
  Monitoring: "◉",
  Redundansi: "↻",
  "Technical Direction": "TD",
  "Show Calling": "SC",
  Rundown: "≡",
  "Stage Management": "ST",
  "Crew Coordination": "CR",
  "Vendor Management": "VN",
  Logistik: "LOG",
  "Mitigasi Risiko": "!",
  "Blackmagic ATEM": "ATEM",
  "Video Routing": "↗",
  "Audio Mixer": "♫",
  "LED/Videotron": "LED",
  "LAN/WLAN": "NET",
  Bandwidth: "BW",
  "AV Integration": "AV",
  "Hybrid Event": "HYB",
  "Adobe Premiere Pro": "Pr",
  "After Effects": "Ae",
  Canva: "C",
  Kepemimpinan: "★",
  "Koordinasi tim": "TM",
  Komunikasi: "MSG",
  "Manajemen waktu": "⏱",
  "Pemecahan masalah": "FIX",
  "Kerja sama": "CO",
  Adaptabilitas: "AD",
  Ketelitian: "✓",
  "Pengambilan keputusan": "DEC",
  "Manajemen tekanan": "∞",
};

interface ModalContent {
  title: string;
  kicker?: string;
  subtitle?: string;
  meta?: string[];
  sections?: { heading: string; text: string }[];
  imageUrl?: string;
  imageAlt?: string;
  linkUrl?: string;
  linkLabel?: string;
}

interface PortfolioClientProps {
  initialData: PortfolioData;
  initialStorage: "postgres" | "local";
  currentYear?: number;
}

export default function PortfolioClient({
  initialData,
  initialStorage,
  currentYear = 2026,
}: PortfolioClientProps) {
  const [data, setData] = useState<PortfolioData>(initialData);
  const [storageMode, setStorageMode] = useState<"postgres" | "local">(
    initialStorage
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [modal, setModal] = useState<ModalContent | null>(null);

  // CMS Auth & Dashboard state
  const [loginOpen, setLoginOpen] = useState(false);
  const [cmsOpen, setCmsOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [isDefaultCreds, setIsDefaultCreds] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Contact form state
  const [msgName, setMsgName] = useState("");
  const [msgEmail, setMsgEmail] = useState("");
  const [msgSubject, setMsgSubject] = useState("");
  const [msgBody, setMsgBody] = useState("");
  const [msgSending, setMsgSending] = useState(false);
  const [toast, setToast] = useState("");

  function showToast(text: string) {
    setToast(text);
    setTimeout(() => setToast(""), 3500);
  }

  // Scroll progress & Reveal IntersectionObserver
  useEffect(() => {
    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLoginOpen(false);
        setModal(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal]);

  // Check session when opening CMS
  async function handleBrandClick(e: React.MouseEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const json = await res.json();
        setStorageMode(json.storage || storageMode);
        setIsDefaultCreds(Boolean(json.isDefaultCredentials));
        if (json.authenticated) {
          setAuthenticated(true);
          setCmsOpen(true);
          return;
        }
      }
    } catch {
      // fallback to login dialog
    }
    setLoginError("");
    setLoginOpen(true);
  }

  async function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || "Login gagal.");
        return;
      }
      setAuthenticated(true);
      setIsDefaultCreds(Boolean(json.isDefaultCredentials));
      setLoginOpen(false);
      setCmsOpen(true);
      setPassword("");
    } catch {
      setLoginError("Gagal menghubungi server autentikasi.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setCmsOpen(false);
    showToast("Berhasil keluar dari CMS.");
  }

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsgSending(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: msgName,
          email: msgEmail,
          subject: msgSubject,
          message: msgBody,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Gagal mengirim pesan.");
        return;
      }
      setMsgName("");
      setMsgEmail("");
      setMsgSubject("");
      setMsgBody("");
      showToast("Pesan berhasil dikirim dan tersimpan di database!");
    } catch {
      showToast("Terjadi kesalahan saat mengirim pesan.");
    } finally {
      setMsgSending(false);
    }
  }

  function openProjectModal(proj: ProjectItem) {
    setModal({
      title: proj.title,
      kicker: proj.meta,
      subtitle: proj.title,
      meta: [proj.role, "Proyek / dokumentasi"],
      imageUrl: proj.imageUrl,
      imageAlt: proj.title,
      sections: [
        { heading: "Tanggung jawab", text: proj.responsibility },
        { heading: "Tantangan", text: proj.challenge },
        { heading: "Pendekatan & pelaksanaan", text: proj.approach },
      ],
    });
  }

  function openCertModal(cert: CertificateItem) {
    setModal({
      title: cert.title,
      kicker: "Sertifikat & penugasan",
      subtitle: cert.title,
      meta: [cert.meta],
      sections: [{ heading: "Informasi", text: cert.detail }],
      linkUrl: cert.documentUrl,
      linkLabel: "Lihat Dokumen Sertifikat ↗",
    });
  }

  function openTimelineModal(
    item: ExperienceItem | OrganizationItem,
    kicker: string
  ) {
    setModal({
      title: item.organization,
      kicker,
      subtitle: item.organization,
      meta: [item.date, item.role],
      sections: [{ heading: "Uraian peran", text: item.description }],
    });
  }

  function openEducationModal(edu: EducationItem) {
    setModal({
      title: edu.institution,
      kicker: "Latar belakang akademik",
      subtitle: edu.institution,
      meta: [edu.period, edu.gpa || edu.program],
      sections: [{ heading: "Program studi", text: edu.program }],
      linkUrl: edu.mapUrl,
      linkLabel: edu.mapLabel,
    });
  }

  function openGalleryModal(tile: GalleryItem) {
    if (!tile.imageUrl) return;
    setModal({
      title: tile.caption,
      imageUrl: tile.imageUrl,
      imageAlt: tile.alt,
      sections: [{ heading: "Keterangan", text: tile.alt }],
    });
  }

  return (
    <>
      <div className="progress" style={{ width: `${scrollProgress}%` }} />

      <header className="nav">
        <div className="nav-inner">
          <a
            className="brand"
            href="#home"
            aria-label="YH, buka panel pengelola CMS"
            onClick={handleBrandClick}
            title="Klik untuk masuk ke CMS"
          >
            YH<span className="dot">.</span>
          </a>
          <nav
            className={`navlinks ${menuOpen ? "open" : ""}`}
            aria-label="Navigasi utama"
          >
            {[
              ["#tentang", "Tentang"],
              ["#pengalaman", "Pengalaman"],
              ["#proyek", "Proyek"],
              ["#organisasi", "Organisasi"],
              ["#sertifikat", "Sertifikat"],
              ["#galeri", "Galeri"],
              ["#tautan", "Tautan"],
              ["#instagram", "Instagram"],
              ["#kontak", "Kontak"],
            ].map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <button
            className="menu-toggle"
            aria-label="Buka navigasi"
            onClick={() => setMenuOpen((o) => !o)}
          >
            ☰
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="reveal">
              <div className="status">
                <span className="pulse" /> {data.hero.status}
              </div>
              <div className="eyebrow" style={{ marginTop: 22 }}>
                {data.hero.eyebrow}
              </div>
              <h1>
                {data.hero.headlineLine1}
                <span>{data.hero.headlineHighlight}</span>
                {data.hero.headlineLine2}
              </h1>
              <p className="hero-copy">{data.hero.description}</p>
              <div className="hero-meta">
                <a className="btn btn-primary" href="#proyek">
                  Lihat proyek terpilih ↗
                </a>
                <a className="btn" href="#kontak">
                  Hubungi saya
                </a>
              </div>
            </div>

            <div className="hero-photo-wrap reveal delay2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="hero-photo"
                src={data.hero.photoUrl}
                alt={data.hero.photoAlt}
              />
              <div className="photo-outline" />
              <div className="photo-label">
                <strong>{data.hero.photoName}</strong>
                <span>{data.hero.photoTagline}</span>
              </div>
            </div>
          </div>
          <div className="scrollhint">Gulir untuk menjelajah</div>
        </section>

        {/* TENTANG */}
        <section id="tentang">
          <div className="wrap reveal">
            <div className="eyebrow">{data.about.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {data.about.title}
            </h2>
            <p className="section-intro">{data.about.intro}</p>
            <div className="grid2">
              <div className="panel">
                <h3>Profil profesional</h3>
                <p className="about-text">{data.about.profileParagraph1}</p>
                <p className="about-text" style={{ marginBottom: 0 }}>
                  {data.about.profileParagraph2}
                </p>
              </div>
              <div className="panel">
                <h3>Fokus pekerjaan</h3>
                <ul className="list-clean">
                  {data.about.focusItems.map((item, idx) => (
                    <li key={idx}>
                      <b>{item.title}</b> — {item.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PENGALAMAN */}
        <section id="pengalaman">
          <div className="wrap reveal">
            <div className="eyebrow">Pengalaman profesional</div>
            <h2 className="section-title">
              Peran, tanggung jawab
              <br />
              dan perkembangan.
            </h2>
            <p className="section-intro">
              Pengalaman kerja yang membentuk kemampuan teknis, koordinasi, dan
              pelaksanaan operasional.
            </p>
            <div className="timeline">
              {data.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="timeline-item"
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    openTimelineModal(exp, "Pengalaman profesional")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openTimelineModal(exp, "Pengalaman profesional");
                    }
                  }}
                >
                  <div className="timeline-date">{exp.date}</div>
                  <h3>{exp.organization}</h3>
                  <b>{exp.role}</b>
                  <p>{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KOMPETENSI */}
        <section id="kompetensi">
          <div className="wrap reveal">
            <div className="eyebrow">Kemampuan</div>
            <h2 className="section-title">
              Keahlian teknis
              <br />
              dan cara kerja.
            </h2>
            <p className="section-intro">
              Kumpulan kemampuan yang dikembangkan melalui pekerjaan produksi,
              dukungan kampus, organisasi, dan proyek teknis.
            </p>
            <div className="grid2">
              {data.skillGroups.map((group) => (
                <div className="panel" key={group.id}>
                  <h3>{group.title}</h3>
                  <div className="chips">
                    {group.items.map((skill) => (
                      <span className="chip" key={skill}>
                        {SKILL_ICON_MAP[skill] && (
                          <span className="chip-icon">
                            {SKILL_ICON_MAP[skill]}
                          </span>
                        )}
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="panel" style={{ marginTop: 18 }}>
              <h3>Kemampuan personal</h3>
              <div className="chips">
                {data.personalSkills.map((skill) => (
                  <span className="chip" key={skill}>
                    {SKILL_ICON_MAP[skill] && (
                      <span className="chip-icon">
                        {SKILL_ICON_MAP[skill]}
                      </span>
                    )}
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROYEK */}
        <section id="proyek">
          <div className="wrap reveal">
            <div className="eyebrow">Proyek &amp; acara terpilih</div>
            <h2 className="section-title">
              Pekerjaan yang pernah
              <br />
              menjadi bagian dari perjalanan.
            </h2>
            <p className="section-intro">
              Rangkuman keterlibatan dalam acara, konferensi, dan pekerjaan
              teknis. Dokumentasi visual dapat dikelola langsung melalui CMS.
            </p>
            <div className="cards">
              {data.projects.map((proj) => (
                <article className="card" key={proj.id}>
                  <div className="card-img">
                    {proj.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={proj.imageUrl} alt={proj.title} />
                    ) : (
                      <div style={{ textAlign: "center", padding: 25 }}>
                        <b>{proj.badgeTitle}</b>
                        <br />
                        <small>{proj.badgeSubtitle}</small>
                      </div>
                    )}
                  </div>
                  <div className="card-body">
                    <div className="card-meta">{proj.meta}</div>
                    <h3>{proj.title}</h3>
                    <p>{proj.summary}</p>
                    <button
                      className="btn btn-small"
                      onClick={() => openProjectModal(proj)}
                    >
                      Baca rincian ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ORGANISASI */}
        <section id="organisasi">
          <div className="wrap reveal">
            <div className="eyebrow">Organisasi &amp; kepanitiaan</div>
            <h2 className="section-title">
              Belajar memimpin,
              <br />
              mengelola, dan berkolaborasi.
            </h2>
            <p className="section-intro">
              Peran organisasi memperkuat pengalaman koordinasi, pengelolaan
              kegiatan, komunikasi dan kerja lintas tim.
            </p>
            <div className="timeline">
              {data.organizations.map((org) => (
                <div
                  key={org.id}
                  className="timeline-item"
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    openTimelineModal(org, "Organisasi & kepanitiaan")
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openTimelineModal(org, "Organisasi & kepanitiaan");
                    }
                  }}
                >
                  <div className="timeline-date">{org.date}</div>
                  <h3>{org.organization}</h3>
                  <b>{org.role}</b>
                  <p>{org.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAPSTONE */}
        <section id="capstone">
          <div className="wrap reveal">
            <div className="eyebrow">{data.capstone.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {data.capstone.title}
            </h2>
            <p className="section-intro">{data.capstone.subtitle}</p>
            <div className="grid2">
              <div className="panel">
                <h3>Tujuan &amp; pendekatan</h3>
                <p className="about-text">{data.capstone.objective}</p>
                <h3>Komponen sistem</h3>
                <div className="chips">
                  {data.capstone.components.map((comp) => (
                    <span className="chip" key={comp}>
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
              <div className="panel">
                <h3>Alur sistem</h3>
                <ul className="list-clean">
                  {data.capstone.steps.map((step, i) => (
                    <li key={i}>
                      <b>{step.title}</b> — {step.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PENDIDIKAN */}
        <section id="pendidikan">
          <div className="wrap reveal">
            <div className="eyebrow">Pendidikan</div>
            <h2 className="section-title">Latar belakang akademik.</h2>
            <div className="grid2">
              {data.educations.map((edu) => (
                <div
                  key={edu.id}
                  className="panel"
                  role="button"
                  tabIndex={0}
                  style={{ cursor: "pointer" }}
                  onClick={() => openEducationModal(edu)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openEducationModal(edu);
                    }
                  }}
                >
                  <div className="timeline-date">{edu.period}</div>
                  <h3>{edu.institution}</h3>
                  <p>{edu.program}</p>
                  {edu.gpa && (
                    <p>
                      <b>{edu.gpa}</b>
                    </p>
                  )}
                  <a
                    className="map-link"
                    href={edu.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span
                      className="contact-icon"
                      style={{
                        width: 24,
                        height: 24,
                        margin: 0,
                        borderRadius: 7,
                      }}
                    >
                      ⌖
                    </span>{" "}
                    {edu.mapLabel}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERTIFIKAT */}
        <section id="sertifikat">
          <div className="wrap reveal">
            <div className="eyebrow">Sertifikasi &amp; penugasan resmi</div>
            <h2 className="section-title">
              Pembelajaran, pengakuan
              <br />
              dan tanggung jawab.
            </h2>
            <p className="section-intro">
              Daftar sertifikat serta surat tugas yang tercantum di CV. Dokumen
              asli dapat ditambahkan melalui CMS.
            </p>
            <div className="cert-grid">
              {data.certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="cert-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => openCertModal(cert)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openCertModal(cert);
                    }
                  }}
                >
                  <div className="cert-icon">{cert.icon}</div>
                  <h3>{cert.title}</h3>
                  <p>{cert.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALERI */}
        <section id="galeri">
          <div className="wrap reveal">
            <div className="eyebrow">Galeri dokumentasi</div>
            <h2 className="section-title">
              Potongan cerita
              <br />
              di balik kegiatan.
            </h2>
            <p className="section-intro">
              Galeri menampilkan foto kegiatan, backstage, dokumentasi teknis,
              dan momen personal yang dikelola melalui CMS.
            </p>
            <div className="gallery-grid" id="galleryGrid">
              {data.gallery.map((tile) => (
                <div
                  key={tile.id}
                  className="gallery-tile"
                  onClick={() => openGalleryModal(tile)}
                >
                  {tile.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={tile.imageUrl} alt={tile.alt} loading="lazy" />
                  )}
                  <div className="tile-caption">{tile.caption}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TAUTAN */}
        <section id="tautan">
          <div className="wrap reveal">
            <div className="eyebrow">Tautan pilihan</div>
            <h2 className="section-title">
              Dokumen dan karya
              <br />
              dalam satu tempat.
            </h2>
            <p className="section-intro">
              Tautan berjudul khusus seperti CV, showreel, dokumentasi, atau
              halaman proyek dapat dikelola melalui CMS.
            </p>
            <div className="links-grid">
              {data.links.map((lk) => (
                <article className="link-card" key={lk.id}>
                  <b>{lk.title}</b>
                  <small>{lk.subtitle}</small>
                  {lk.url ? (
                    <a
                      className="btn btn-small"
                      href={lk.url}
                      target={lk.url.startsWith("mailto:") ? undefined : "_blank"}
                      rel={
                        lk.url.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                    >
                      {lk.buttonLabel || "Buka tautan ↗"}
                    </a>
                  ) : (
                    <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                      {lk.placeholderText || "Dokumen dapat ditambahkan di CMS"}
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INSTAGRAM */}
        <section id="instagram">
          <div className="wrap reveal">
            <div className="eyebrow">Instagram Journal</div>
            <h2 className="section-title">Cerita yang saya bagikan.</h2>
            <p className="section-intro">
              Postingan Instagram pilihan ditampilkan di sini dengan cover dan
              tautan langsung.
            </p>
            <div className="insta-grid">
              {data.instagram.map((ig) => (
                <article className="insta-card" key={ig.id}>
                  <div className="insta-preview">
                    {ig.coverUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={ig.coverUrl} alt={ig.title} />
                    ) : (
                      "Posting Instagram akan ditampilkan di sini setelah ditambahkan."
                    )}
                  </div>
                  <div>
                    <b>{ig.title}</b>
                    <p>{ig.caption}</p>
                    <a
                      className="btn btn-small"
                      href={ig.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Kunjungi Instagram ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* KONTAK */}
        <section id="kontak">
          <div className="wrap reveal">
            <div className="contact-box">
              <div className="eyebrow">{data.contact.eyebrow}</div>
              <h2 style={{ whiteSpace: "pre-line" }}>{data.contact.title}</h2>
              <p className="section-intro">{data.contact.intro}</p>
              <div className="hero-meta">
                <a
                  className="btn btn-primary contact-link"
                  href={`mailto:${data.contact.email}`}
                >
                  <span className="contact-icon">✉</span>
                  <span>
                    Surel<strong>{data.contact.email} ↗</strong>
                  </span>
                </a>
                <a
                  className="btn contact-link"
                  href={data.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-icon">WA</span>
                  <span>
                    WhatsApp<strong>{data.contact.whatsappLabel}</strong>
                  </span>
                </a>
                <a
                  className="btn contact-link"
                  href={data.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-icon">in</span>
                  <span>
                    LinkedIn<strong>{data.contact.linkedinLabel}</strong>
                  </span>
                </a>
                <a
                  className="btn contact-link"
                  href={data.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-icon">◎</span>
                  <span>
                    Instagram<strong>{data.contact.instagramLabel}</strong>
                  </span>
                </a>
              </div>

              {/* Form Pesan Langsung ke Database */}
              <form
                onSubmit={handleContactSubmit}
                className="contact-form-grid"
              >
                <input
                  className="field-input"
                  placeholder="Nama Anda"
                  required
                  value={msgName}
                  onChange={(e) => setMsgName(e.target.value)}
                />
                <input
                  className="field-input"
                  type="email"
                  placeholder="Email Anda"
                  required
                  value={msgEmail}
                  onChange={(e) => setMsgEmail(e.target.value)}
                />
                <input
                  className="field-input"
                  style={{ gridColumn: "1 / -1" }}
                  placeholder="Subjek / Keperluan (opsional)"
                  value={msgSubject}
                  onChange={(e) => setMsgSubject(e.target.value)}
                />
                <textarea
                  className="field-textarea"
                  style={{ gridColumn: "1 / -1" }}
                  rows={3}
                  placeholder="Tulis pesan Anda di sini..."
                  required
                  value={msgBody}
                  onChange={(e) => setMsgBody(e.target.value)}
                />
                <div style={{ gridColumn: "1 / -1" }}>
                  <button
                    className="btn btn-primary"
                    type="submit"
                    disabled={msgSending}
                  >
                    {msgSending ? "Mengirim..." : "Kirim Pesan ↗"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>
            © {currentYear} Muhammad Yusuf Habibi · Portofolio
            profesional
          </span>
          <span>
            Dirancang untuk menampilkan pengalaman, karya, dan perjalanan.
          </span>
        </div>
      </footer>

      {/* LOGIN MODAL CMS */}
      {loginOpen && (
        <div
          className="cms-login-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="loginTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLoginOpen(false);
          }}
        >
          <div className="login-card">
            <div className="eyebrow">Area pengelola</div>
            <h2 id="loginTitle">Masuk ke CMS</h2>
            <p>
              Autentikasi diverifikasi oleh server. Masukkan kredensial admin
              untuk mengelola konten dan melihat pesan masuk.
            </p>
            <form onSubmit={handleLoginSubmit}>
              <label htmlFor="cmsUser">Nama pengguna</label>
              <input
                id="cmsUser"
                autoComplete="username"
                required
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <label htmlFor="cmsPass">Kata sandi</label>
              <input
                id="cmsPass"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                className="btn btn-primary"
                style={{ marginTop: 16, width: "100%" }}
                type="submit"
                disabled={loginLoading}
              >
                {loginLoading ? "Memverifikasi..." : "Masuk ke Dashboard CMS"}
              </button>
            </form>
            {loginError && <div className="login-error">{loginError}</div>}
            <button
              className="btn btn-small"
              style={{ marginTop: 12 }}
              onClick={() => setLoginOpen(false)}
            >
              Kembali ke portfolio
            </button>
          </div>
        </div>
      )}

      {/* DETAIL POPUP MODAL */}
      <div
        className={`modal ${modal ? "open" : ""}`}
        aria-hidden={!modal}
        onClick={(e) => {
          if (e.target === e.currentTarget) setModal(null);
        }}
      >
        <div className="modal-content">
          <div className="modal-head">
            <h3>{modal?.title || "Detail"}</h3>
            <button className="close" onClick={() => setModal(null)}>
              Tutup ✕
            </button>
          </div>
          {modal && (
            <div>
              {modal.kicker && (
                <div className="popup-kicker">{modal.kicker}</div>
              )}
              {modal.subtitle && (
                <h2 className="popup-title">{modal.subtitle}</h2>
              )}
              {modal.meta && modal.meta.length > 0 && (
                <div className="popup-meta">
                  {modal.meta.map((m, idx) => (
                    <span key={idx}>{m}</span>
                  ))}
                </div>
              )}
              {modal.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={modal.imageUrl}
                  alt={modal.imageAlt || modal.title}
                  style={{
                    width: "100%",
                    maxHeight: "70vh",
                    objectFit: "contain",
                    borderRadius: 14,
                    marginTop: 12,
                  }}
                />
              )}
              {modal.sections?.map((sec, idx) => (
                <div className="popup-section" key={idx}>
                  <h4>{sec.heading}</h4>
                  <p>{sec.text}</p>
                </div>
              ))}
              {modal.linkUrl && (
                <div style={{ marginTop: 16 }}>
                  <a
                    className="btn btn-primary btn-small"
                    href={modal.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {modal.linkLabel || "Buka Tautan ↗"}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* CMS DASHBOARD */}
      {cmsOpen && authenticated && (
        <CmsDashboard
          initialData={data}
          storageMode={storageMode}
          isDefaultCredentials={isDefaultCreds}
          onClose={() => setCmsOpen(false)}
          onSaved={(newData) => {
            setData(newData);
            showToast("Data portofolio berhasil diperbarui!");
          }}
          onLogout={handleLogout}
        />
      )}

      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </>
  );
}

