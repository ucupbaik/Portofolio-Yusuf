"use client";

import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  GalleryItem,
  OrganizationItem,
  PortfolioData,
  ProjectItem,
} from "@/types/portfolio";
import {
  getCertIcon,
  getLinkIcon,
  SKILL_FA_ICONS,
  UI_ICONS,
} from "@/lib/icons";
import CmsDashboard from "./CmsDashboard";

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

const sectionReveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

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

  // Smooth scroll progress bar via Framer Motion
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  function showToast(text: string) {
    setToast(text);
    setTimeout(() => setToast(""), 3500);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLoginOpen(false);
        setModal(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal]);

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
      <motion.div
        className="progress"
        style={{ scaleX, transformOrigin: "0%", width: "100%" }}
      />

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
            <FontAwesomeIcon icon={menuOpen ? UI_ICONS.close : UI_ICONS.bars} />
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="status"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.45 }}
              >
                <span className="pulse" /> {data.hero.status}
              </motion.div>
              <motion.div
                className="eyebrow"
                style={{ marginTop: 22 }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.5 }}
              >
                {data.hero.eyebrow}
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.65 }}
              >
                {data.hero.headlineLine1}
                <span>{data.hero.headlineHighlight}</span>
                {data.hero.headlineLine2}
              </motion.h1>
              <motion.p
                className="hero-copy"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
              >
                {data.hero.description}
              </motion.p>
              <motion.div
                className="hero-meta"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.55 }}
              >
                <motion.a
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn btn-primary"
                  href="#proyek"
                >
                  <FontAwesomeIcon icon={UI_ICONS.video} />
                  Lihat proyek terpilih ↗
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn"
                  href="#kontak"
                >
                  <FontAwesomeIcon icon={UI_ICONS.email} />
                  Hubungi saya
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-photo-wrap"
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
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
            </motion.div>
          </div>
          <div className="scrollhint">Gulir untuk menjelajah</div>
        </section>

        {/* TENTANG */}
        <section id="tentang">
          <motion.div className="wrap" {...sectionReveal}>
            <div className="eyebrow">{data.about.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {data.about.title}
            </h2>
            <p className="section-intro">{data.about.intro}</p>
            <div className="grid2">
              <motion.div
                className="panel"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <h3>Profil profesional</h3>
                <p className="about-text">{data.about.profileParagraph1}</p>
                <p className="about-text" style={{ marginBottom: 0 }}>
                  {data.about.profileParagraph2}
                </p>
              </motion.div>
              <motion.div
                className="panel"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <h3>Fokus pekerjaan</h3>
                <ul className="list-clean">
                  {data.about.focusItems.map((item, idx) => (
                    <li key={idx}>
                      <b>{item.title}</b> — {item.description}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* PENGALAMAN */}
        <section id="pengalaman">
          <motion.div className="wrap" {...sectionReveal}>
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
              {data.experiences.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  className="timeline-item"
                  role="button"
                  tabIndex={0}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  whileHover={{ x: 6 }}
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
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* KOMPETENSI */}
        <section id="kompetensi">
          <motion.div className="wrap" {...sectionReveal}>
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
              {data.skillGroups.map((group, gIdx) => (
                <motion.div
                  className="panel"
                  key={group.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: gIdx * 0.07, duration: 0.45 }}
                >
                  <h3>{group.title}</h3>
                  <div className="chips">
                    {group.items.map((skill) => (
                      <motion.span
                        className="chip"
                        key={skill}
                        whileHover={{ y: -3, scale: 1.03 }}
                        transition={{ duration: 0.18 }}
                      >
                        <span className="chip-icon">
                          <FontAwesomeIcon
                            icon={SKILL_FA_ICONS[skill] || UI_ICONS.award}
                          />
                        </span>
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div
              className="panel"
              style={{ marginTop: 18 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
            >
              <h3>Kemampuan personal &amp; bahasa</h3>
              <div className="chips">
                {data.personalSkills.map((skill) => (
                  <motion.span
                    className="chip"
                    key={skill}
                    whileHover={{ y: -3, scale: 1.03 }}
                    transition={{ duration: 0.18 }}
                  >
                    <span className="chip-icon">
                      <FontAwesomeIcon
                        icon={SKILL_FA_ICONS[skill] || UI_ICONS.award}
                      />
                    </span>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* PROYEK */}
        <section id="proyek">
          <motion.div className="wrap" {...sectionReveal}>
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
              {data.projects.map((proj, idx) => (
                <motion.article
                  className="card"
                  key={proj.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ delay: (idx % 3) * 0.08, duration: 0.45 }}
                  whileHover={{ y: -6 }}
                >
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
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn btn-small"
                      onClick={() => openProjectModal(proj)}
                    >
                      Baca rincian ↗
                    </motion.button>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ORGANISASI */}
        <section id="organisasi">
          <motion.div className="wrap" {...sectionReveal}>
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
              {data.organizations.map((org, idx) => (
                <motion.div
                  key={org.id}
                  className="timeline-item"
                  role="button"
                  tabIndex={0}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.08, duration: 0.45 }}
                  whileHover={{ x: 6 }}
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
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* CAPSTONE */}
        <section id="capstone">
          <motion.div className="wrap" {...sectionReveal}>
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
                    <motion.span
                      className="chip"
                      key={comp}
                      whileHover={{ y: -3, scale: 1.03 }}
                    >
                      <span className="chip-icon">
                        <FontAwesomeIcon
                          icon={SKILL_FA_ICONS[comp] || UI_ICONS.award}
                        />
                      </span>
                      {comp}
                    </motion.span>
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
          </motion.div>
        </section>

        {/* PENDIDIKAN */}
        <section id="pendidikan">
          <motion.div className="wrap" {...sectionReveal}>
            <div className="eyebrow">Pendidikan</div>
            <h2 className="section-title">Latar belakang akademik.</h2>
            <div className="grid2">
              {data.educations.map((edu) => (
                <motion.div
                  key={edu.id}
                  className="panel"
                  role="button"
                  tabIndex={0}
                  style={{ cursor: "pointer" }}
                  whileHover={{ y: -4 }}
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
                      <FontAwesomeIcon icon={UI_ICONS.location} />
                    </span>{" "}
                    {edu.mapLabel}
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* SERTIFIKAT */}
        <section id="sertifikat">
          <motion.div className="wrap" {...sectionReveal}>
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
              {data.certificates.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  className="cert-card"
                  role="button"
                  tabIndex={0}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: (idx % 3) * 0.08, duration: 0.45 }}
                  whileHover={{ y: -5 }}
                  onClick={() => openCertModal(cert)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openCertModal(cert);
                    }
                  }}
                >
                  <div className="cert-icon">
                    <FontAwesomeIcon icon={getCertIcon(cert.icon)} />
                  </div>
                  <h3>{cert.title}</h3>
                  <p>{cert.subtitle}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* GALERI */}
        <section id="galeri">
          <motion.div className="wrap" {...sectionReveal}>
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
              {data.gallery.map((tile, idx) => (
                <motion.div
                  key={tile.id}
                  className="gallery-tile"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                  whileHover={{ y: -4 }}
                  onClick={() => openGalleryModal(tile)}
                >
                  {tile.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={tile.imageUrl} alt={tile.alt} loading="lazy" />
                  ) : (
                    <div
                      style={{
                        height: "100%",
                        display: "grid",
                        placeItems: "center",
                        color: "#3f4752",
                        fontSize: "2rem",
                      }}
                    >
                      <FontAwesomeIcon icon={UI_ICONS.camera} />
                    </div>
                  )}
                  <div className="tile-caption">{tile.caption}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* TAUTAN */}
        <section id="tautan">
          <motion.div className="wrap" {...sectionReveal}>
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
                <motion.article
                  className="link-card"
                  key={lk.id}
                  whileHover={{ y: -4 }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 4,
                    }}
                  >
                    <span className="link-icon-badge">
                      <FontAwesomeIcon icon={getLinkIcon(lk.title)} />
                    </span>
                    <b>{lk.title}</b>
                  </div>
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
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* INSTAGRAM */}
        <section id="instagram">
          <motion.div className="wrap" {...sectionReveal}>
            <div className="eyebrow">Instagram Journal</div>
            <h2 className="section-title">Cerita yang saya bagikan.</h2>
            <p className="section-intro">
              Postingan Instagram pilihan ditampilkan di sini dengan cover dan
              tautan langsung.
            </p>
            <div className="insta-grid">
              {data.instagram.map((ig) => (
                <motion.article
                  className="insta-card"
                  key={ig.id}
                  whileHover={{ y: -4 }}
                >
                  <div className="insta-preview">
                    {ig.coverUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={ig.coverUrl} alt={ig.title} />
                    ) : (
                      <div style={{ display: "grid", gap: 10, placeItems: "center" }}>
                        <FontAwesomeIcon
                          icon={UI_ICONS.instagram}
                          style={{ fontSize: "2rem", color: "var(--orange)" }}
                        />
                        <span>
                          Posting Instagram akan ditampilkan di sini setelah
                          ditambahkan.
                        </span>
                      </div>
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
                      <FontAwesomeIcon icon={UI_ICONS.instagram} />
                      Kunjungi Instagram ↗
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* KONTAK */}
        <section id="kontak">
          <motion.div className="wrap" {...sectionReveal}>
            <div className="contact-box">
              <div className="contact-unified-grid">
                <div>
                  <div className="eyebrow">{data.contact.eyebrow}</div>
                  <h2 style={{ whiteSpace: "pre-line" }}>
                    {data.contact.title}
                  </h2>
                  <p className="section-intro" style={{ marginBottom: 0 }}>
                    {data.contact.intro}
                  </p>
                  <div className="contact-buttons-grid">
                    <motion.a
                      whileHover={{ y: -2 }}
                      className="btn btn-primary contact-link"
                      href={`mailto:${data.contact.email}`}
                      title={data.contact.email}
                    >
                      <span className="contact-icon">
                        <FontAwesomeIcon icon={UI_ICONS.email} />
                      </span>
                      <span className="contact-link-text">
                        <span className="contact-link-label">Surel</span>
                        <strong>{data.contact.email}</strong>
                      </span>
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -2 }}
                      className="btn contact-link"
                      href={data.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="contact-icon">
                        <FontAwesomeIcon icon={UI_ICONS.whatsapp} />
                      </span>
                      <span className="contact-link-text">
                        <span className="contact-link-label">WhatsApp</span>
                        <strong>{data.contact.whatsappLabel}</strong>
                      </span>
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -2 }}
                      className="btn contact-link"
                      href={data.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="contact-icon">
                        <FontAwesomeIcon icon={UI_ICONS.linkedin} />
                      </span>
                      <span className="contact-link-text">
                        <span className="contact-link-label">LinkedIn</span>
                        <strong>{data.contact.linkedinLabel}</strong>
                      </span>
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -2 }}
                      className="btn contact-link"
                      href={data.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="contact-icon">
                        <FontAwesomeIcon icon={UI_ICONS.instagram} />
                      </span>
                      <span className="contact-link-text">
                        <span className="contact-link-label">Instagram</span>
                        <strong>{data.contact.instagramLabel}</strong>
                      </span>
                    </motion.a>
                  </div>
                </div>

                {/* Form Pesan Langsung ke Database */}
                <form
                  onSubmit={handleContactSubmit}
                  className="contact-form-grid"
                >
                  <div style={{ gridColumn: "1 / -1", marginBottom: 2 }}>
                    <strong style={{ fontSize: "0.95rem" }}>
                      Kirim Pesan Langsung
                    </strong>
                  </div>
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
                    <motion.button
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn btn-primary"
                      style={{ width: "100%" }}
                      type="submit"
                      disabled={msgSending}
                    >
                      <FontAwesomeIcon icon={UI_ICONS.send} />
                      {msgSending ? "Mengirim..." : "Kirim Pesan"}
                    </motion.button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>
            © {currentYear} Muhammad Yusuf Habibi · Portofolio profesional
          </span>
          <span>
            Dirancang untuk menampilkan pengalaman, karya, dan perjalanan.
          </span>
        </div>
      </footer>

      {/* LOGIN MODAL CMS */}
      <AnimatePresence>
        {loginOpen && (
          <motion.div
            className="cms-login-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="loginTitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLoginOpen(false);
            }}
          >
            <motion.div
              className="login-card"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DETAIL POPUP MODAL */}
      <AnimatePresence>
        {modal && (
          <motion.div
            className="modal open"
            aria-hidden={false}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModal(null);
            }}
          >
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="modal-head">
                <h3>{modal.title}</h3>
                <button className="close" onClick={() => setModal(null)}>
                  Tutup <FontAwesomeIcon icon={UI_ICONS.close} />
                </button>
              </div>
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
