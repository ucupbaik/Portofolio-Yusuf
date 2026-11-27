import { PortfolioData } from "@/types/portfolio";

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  hero: {
    status: "TERBUKA UNTUK PROYEK & KOLABORASI",
    eyebrow: "Muhammad Yusuf Habibi · Purwokerto, Indonesia",
    headlineLine1: "Di balik layar,",
    headlineHighlight: "semua harus",
    headlineLine2: "terhubung.",
    description:
      "Saya bergerak di bidang produksi siaran, live production, arahan teknis, dan multimedia audiovisual—menghubungkan tim, perangkat, serta alur acara agar setiap momen berjalan lancar.",
    photoUrl: "/images/yusuf-hero.jpg",
    photoAlt:
      "Foto utama Muhammad Yusuf Habibi mengenakan rompi merah Telkom University di alam terbuka",
    photoName: "Muhammad Yusuf Habibi",
    photoTagline: "Produksi · Teknologi · Koordinasi",
  },
  about: {
    eyebrow: "Tentang saya",
    title: "Menghubungkan teknologi\ndan jalannya sebuah acara.",
    intro:
      "Lulusan Teknik Telekomunikasi dengan pengalaman dalam produksi siaran, produksi acara, dan multimedia audiovisual melalui keterlibatan dalam kegiatan kampus, konferensi, serta acara berskala nasional dan internasional.",
    profileParagraph1:
      "Saya terbiasa bekerja di lingkungan produksi yang membutuhkan kesiapan teknis, koordinasi lintas divisi, ketelitian, serta respons cepat terhadap perubahan di lapangan. Pengalaman saya mencakup operasional siaran langsung multi-kamera, penyiapan perangkat audiovisual, pengelolaan alur teknis, koordinasi kru dan vendor, serta troubleshooting saat acara berlangsung.",
    profileParagraph2:
      "Saya ingin terus berkembang di bidang broadcasting, television production, live streaming, production house, event production, dan bidang teknologi lain yang sejalan.",
    focusItems: [
      {
        title: "Produksi siaran langsung",
        description: "multi-kamera, switching, streaming, encoding",
      },
      {
        title: "Arahan teknis",
        description: "rundown, show calling, koordinasi panggung dan kru",
      },
      {
        title: "Integrasi audiovisual",
        description: "routing, audio, visual, LED/videotron",
      },
      {
        title: "Operasional acara",
        description: "persiapan, vendor, logistik, mitigasi dan troubleshooting",
      },
      {
        title: "Teknologi multimedia",
        description: "e-learning, laboratorium dan dukungan pembelajaran digital",
      },
    ],
  },
  experiences: [
    {
      id: "exp-meepo",
      date: "2023 — SEKARANG · FREELANCE",
      organization: "Meepo Digital Projek",
      role: "Event Specialist & Koordinator Teknis",
      description:
        "Menangani koordinasi teknis dan produksi acara, menjadi Technical Director maupun Show Coordinator, mengoperasikan siaran multi-kamera, mengelola routing, encoding, sistem cadangan, serta koordinasi kru dan vendor.",
    },
    {
      id: "exp-internship",
      date: "2023 — 2026 · MAGANG",
      organization:
        "Telkom University Purwokerto — Advance Learning & Pusat Bahasa",
      role: "Multimedia & E-Learning Support",
      description:
        "Mendukung e-learning, perangkat audiovisual, encoding dan live streaming. Melakukan troubleshooting jaringan, perangkat audiovisual, platform pembelajaran, serta dokumentasi solusi kendala teknis.",
    },
    {
      id: "exp-aslab",
      date: "2024 — 2025 · 2 SEMESTER",
      organization: "Telkom University Purwokerto",
      role: "Asisten Laboratorium E-Learning",
      description:
        "Menyiapkan, mengonfigurasi, mengkalibrasi dan merawat perangkat keras serta perangkat lunak multimedia; mendampingi mahasiswa dan memastikan kesiapan fasilitas praktikum.",
    },
  ],
  skillGroups: [
    {
      id: "skill-broadcast",
      title: "Produksi siaran & streaming",
      items: [
        "Multi-camera",
        "Video switching",
        "Live streaming",
        "OBS Studio",
        "vMix",
        "Wirecast",
        "Encoding",
        "Monitoring",
        "Redundansi",
      ],
    },
    {
      id: "skill-direction",
      title: "Arahan teknis & acara",
      items: [
        "Technical Direction",
        "Show Calling",
        "Rundown",
        "Stage Management",
        "Crew Coordination",
        "Vendor Management",
        "Logistik",
        "Mitigasi Risiko",
      ],
    },
    {
      id: "skill-av",
      title: "Audio visual & infrastruktur",
      items: [
        "Blackmagic ATEM",
        "Video Routing",
        "Audio Mixer",
        "LED/Videotron",
        "LAN/WLAN",
        "Bandwidth",
        "AV Integration",
        "Hybrid Event",
      ],
    },
    {
      id: "skill-software",
      title: "Perangkat lunak & produksi konten",
      items: [
        "Adobe Premiere Pro",
        "After Effects",
        "Canva",
        "OBS Studio",
        "vMix",
        "Wirecast",
      ],
    },
  ],
  personalSkills: [
    "Kepemimpinan",
    "Koordinasi tim",
    "Komunikasi",
    "Manajemen waktu",
    "Pemecahan masalah",
    "Kerja sama",
    "Adaptabilitas",
    "Ketelitian",
    "Pengambilan keputusan",
    "Manajemen tekanan",
  ],
  projects: [
    {
      id: "agers",
      badgeTitle: "AGERS & OETIC 2025",
      badgeSubtitle: "Konferensi internasional · Hybrid",
      meta: "Desember 2025 · 4 hari",
      title: "AGERS & OETIC 2025",
      summary:
        "Technical Lead & Live Streaming Operator. Mengelola kesiapan siaran, perangkat, jaringan, bandwidth dan transisi sesi luring–daring.",
      role: "Technical Lead & Live Streaming Operator",
      responsibility:
        "Memimpin operasional teknis siaran langsung konferensi hybrid, mengatur konfigurasi perangkat penyiaran, pemantauan jaringan dan alokasi bandwidth.",
      challenge:
        "Menjaga kesiapan perangkat dan kestabilan koneksi selama rangkaian konferensi empat hari serta transisi sesi luring dan daring.",
      approach:
        "Melakukan persiapan perangkat, koordinasi tim, pengecekan jaringan, serta pemantauan operasional sepanjang kegiatan.",
    },
    {
      id: "centive",
      badgeTitle: "CENTIVE",
      badgeSubtitle: "Conference · 3 edisi",
      meta: "2023 · 2024 · 2025",
      title: "Konferensi Nasional CENTIVE",
      summary:
        "Technical Lead & Live Streaming Operator. Mengarahkan alur multimedia, siaran sesi pleno dan paralel, serta integrasi audio-visual.",
      role: "Technical Lead & Live Streaming Operator",
      responsibility:
        "Mengelola infrastruktur multimedia, alur presentasi hybrid, siaran sesi pleno dan paralel, sinkronisasi rundown, serta integrasi tata suara dan visual.",
      challenge:
        "Memastikan kelancaran sesi dan stabilitas bandwidth bagi peserta luring maupun daring.",
      approach:
        "Koordinasi teknis lintas tim, persiapan multimedia, integrasi audiovisual, dan pemantauan siaran.",
    },
    {
      id: "comnetsat",
      badgeTitle: "IEEE COMNETSAT 2024",
      badgeSubtitle: "Konferensi internasional",
      meta: "November 2024 · Mataram, Lombok",
      title: "IEEE COMNETSAT 2024",
      summary:
        "Technical & Live Streaming Operator. Menyelaraskan tim audiovisual dan live streaming serta mengonfigurasi LAN/WLAN dan bandwidth.",
      role: "Technical & Live Streaming Operator · Staf Divisi Event",
      responsibility:
        "Menyelaraskan kerja tim audiovisual dan live streaming serta mengonfigurasi LAN/WLAN dan manajemen bandwidth.",
      challenge:
        "Menjaga kestabilan koneksi dan mendukung operasional konferensi.",
      approach:
        "Koordinasi audiovisual dan konfigurasi jaringan sesuai kebutuhan kegiatan.",
    },
    {
      id: "launch",
      badgeTitle: "GRAND LAUNCHING",
      badgeSubtitle: "Institutional event · Backstage",
      meta: "Oktober 2024 · Tel-U Purwokerto",
      title: "Grand Launching Tel-U",
      summary:
        "Tim Backstage Divisi Acara. Menjalankan dukungan siaran, integrasi audio dan videotron serta gladi bersih bersama tim dan vendor.",
      role: "Tim Backstage",
      responsibility:
        "Mendukung siaran langsung, integrasi audio dengan videotron, serta pelaksanaan gladi bersih bersama tim produksi dan vendor.",
      challenge:
        "Memastikan sistem dan koordinasi siap sebelum acara institusi berlangsung.",
      approach:
        "Dry run, pengecekan integrasi audiovisual, dan koordinasi dengan tim produksi/vendor.",
    },
    {
      id: "esports",
      badgeTitle: "ESPORTS BROADCAST",
      badgeSubtitle: "Competition & operations",
      meta: "2022 — 2025 · UKM Esports",
      title: "Turnamen Esports",
      summary:
        "Terlibat dalam penyelenggaraan turnamen tingkat universitas hingga nasional, operasional siaran kompetisi, dan pengelolaan kegiatan UKM.",
      role: "Wakil Ketua (2024–2025) · Staf Event Organizer (2022–2024)",
      responsibility:
        "Mendukung program kerja, turnamen universitas hingga nasional, dan operasional siaran kompetisi.",
      challenge: "Mengelola kegiatan dan kebutuhan operasional kompetisi.",
      approach:
        "Koordinasi internal, penyelenggaraan acara, serta dukungan teknis siaran.",
    },
    {
      id: "iot",
      badgeTitle: "CAPSTONE DESIGN · IoT",
      badgeSubtitle: "ESP32 · Computer Vision",
      meta: "2026 · Ketua Tim",
      title: "Sistem Pemilah Sampah Otomatis",
      summary:
        "Purwarupa ESP32 dan kamera dengan YOLO, sensor ultrasonik, servo, MQTT, serta aplikasi pemantauan seluler.",
      role: "Ketua Tim Pengembangan",
      responsibility:
        "Merancang dan menguji purwarupa berbasis ESP32 dan kamera dengan YOLO untuk klasifikasi plastik, kertas, dan kaleng; mengintegrasikan sensor ultrasonik, servo, MQTT, dan pemantauan aplikasi seluler.",
      challenge:
        "Mengintegrasikan deteksi visual, mekanisme pemilahan, dan pemantauan status ke dalam alur sistem.",
      approach:
        "Integrasi komponen, pengujian prototipe, komunikasi MQTT, dan pemantauan status perangkat.",
    },
  ],
  organizations: [
    {
      id: "org-esports-wk",
      date: "2024 — 2025",
      organization: "UKM Esports Telkom University",
      role: "Wakil Ketua",
      description:
        "Menggerakkan divisi internal, menjalankan program kerja tahunan, serta mendukung turnamen universitas hingga nasional dan operasional siaran kompetisi.",
    },
    {
      id: "org-esports-eo",
      date: "2022 — 2024",
      organization: "UKM Esports Telkom University",
      role: "Staf Event Organizer",
      description:
        "Terlibat dalam penyelenggaraan turnamen esports dan operasional siaran kompetisi.",
    },
    {
      id: "org-pkkmb",
      date: "2023 · 2024 — 2025",
      organization: "PKKMB Telkom University",
      role: "Staf Logistik → Koordinator Logistik",
      description:
        "Melakukan pendataan perlengkapan, inventaris, vendor, arus barang, pemetaan zona kegiatan, simulasi pergerakan, dan mitigasi risiko.",
    },
    {
      id: "org-satria",
      date: "2023 — 2025",
      organization: "Satria Muda Tel-U",
      role: "Staf PDD",
      description:
        "Mendokumentasikan kegiatan melalui fotografi serta memastikan perlengkapan dan peralatan pendukung berfungsi dengan baik.",
    },
    {
      id: "org-pemira",
      date: "2022 — 2023",
      organization: "PEMIRA Telkom University",
      role: "Staf IT Team (2022) · Staf Biro Kominfo (2023)",
      description:
        "Mengelola dukungan teknis sistem pemungutan suara, jaringan, bantuan pengguna, publikasi informasi, media sosial dan siaran debat.",
    },
  ],
  capstone: {
    eyebrow: "Proyek teknis",
    title: "Sistem Pemilah Sampah\nOtomatis Berbasis IoT.",
    subtitle: "Capstone Design · 2026 · Ketua Tim · Telkom University Purwokerto",
    objective:
      "Merancang, mengembangkan, dan menguji purwarupa pemilah sampah anorganik otomatis dengan kamera dan computer vision untuk mengenali plastik, kertas, dan kaleng, kemudian mengarahkan pemilahan menggunakan aktuator.",
    components: [
      "ESP32",
      "Kamera",
      "YOLO",
      "Sensor Ultrasonik",
      "Servo",
      "MQTT",
      "Aplikasi Seluler",
    ],
    steps: [
      { title: "1. Deteksi", description: "kamera mengambil citra sampah" },
      {
        title: "2. Klasifikasi",
        description: "model YOLO mengidentifikasi kategori",
      },
      {
        title: "3. Pengukuran",
        description: "sensor ultrasonik mendukung pemantauan",
      },
      {
        title: "4. Pemilahan",
        description: "servo mengarahkan mekanisme pemisah",
      },
      {
        title: "5. Pemantauan",
        description: "data/status dikirim melalui MQTT ke aplikasi",
      },
    ],
  },
  educations: [
    {
      id: "edu-telu",
      period: "2022 — 2026",
      institution: "Telkom University Purwokerto",
      program: "Sarjana Teknik (S.T.) — Teknik Telekomunikasi",
      gpa: "IPK 3,56 / 4,00",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Telkom+University+Purwokerto",
      mapLabel: "Lihat lokasi kampus di Google Maps ↗",
    },
    {
      id: "edu-smk",
      period: "2019 — 2022",
      institution: "SMK Telkom 1 Medan",
      program: "Teknik Komputer dan Jaringan",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=SMK+Telkom+1+Medan",
      mapLabel: "Lihat lokasi sekolah di Google Maps ↗",
    },
  ],
  certificates: [
    {
      id: "cert-eprt",
      icon: "E",
      title: "EPrT — English Proficiency Test",
      subtitle:
        "Telkom University Language Center · Skor 403 · Berlaku hingga 17 Juni 2028",
      meta: "Skor 403 · Berlaku hingga 17 Juni 2028",
      detail:
        "Tes kemampuan bahasa Inggris yang diselenggarakan Telkom University Language Center.",
    },
    {
      id: "cert-internship",
      icon: "IN",
      title: "Sertifikat Student Internship",
      subtitle: "Advance Learning & Pusat Bahasa · Telkom University Purwokerto",
      meta: "Magang · Dukungan multimedia dan e-learning",
      detail:
        "Pengalaman magang pada Advance Learning & Pusat Bahasa, Telkom University Purwokerto.",
    },
    {
      id: "cert-aslab",
      icon: "LAB",
      title: "Sertifikat Asisten Laboratorium E-Learning",
      subtitle: "Telkom University Purwokerto · Semester Ganjil & Genap 2024/2025",
      meta: "Telkom University Purwokerto · 2024/2025",
      detail:
        "Penugasan sebagai asisten laboratorium pada semester ganjil dan genap, termasuk dukungan fasilitas, perangkat, dan kegiatan pembelajaran.",
    },
    {
      id: "cert-ops",
      icon: "OPS",
      title: "Coordinator Logistics and Operations",
      subtitle: "Telkom Orientation Days 2025",
      meta: "Telkom Orientation Days 2025",
      detail:
        "Peran koordinasi logistik dan operasional pada Telkom Orientation Days, termasuk pengelolaan kebutuhan perlengkapan dan alur kerja tim.",
    },
    {
      id: "cert-st",
      icon: "ST",
      title: "Surat Tugas Resmi 2024–2025",
      subtitle: "FLS2N 2024, Visi Misi Tel-U, tim FOH CALMS/CECOND/CeLVI",
      meta: "Penugasan institusional",
      detail:
        "Kumpulan penugasan yang tercantum pada CV, termasuk FLS2N 2024, Visi Misi Tel-U, dan tim FOH CALMS/CECOND/CeLVI.",
    },
    {
      id: "cert-ls",
      icon: "LS",
      title: "Penugasan Live Stream & Workshop",
      subtitle:
        "CENTIVE 2024, Workshop Akreditasi LAM INFOKOM, Workshop Kampus Ramah Disabilitas, Central Java Student Leader Summit 2025",
      meta: "Siaran langsung · Workshop · Dukungan teknis",
      detail:
        "Keterlibatan pada CENTIVE 2024, Workshop Akreditasi LAM INFOKOM, Workshop Kampus Ramah Disabilitas, dan Central Java Student Leader Summit 2025.",
    },
  ],
  gallery: [
    {
      id: "gal-1",
      caption: "Profil · Muhammad Yusuf Habibi",
      alt: "Foto utama Yusuf",
      imageUrl: "/images/yusuf-hero.jpg",
    },
    {
      id: "gal-2",
      caption: "Dokumentasi acara dapat ditambahkan melalui CMS.",
      alt: "Dokumentasi acara",
    },
    {
      id: "gal-3",
      caption: "Behind the scenes · Menunggu unggahan.",
      alt: "Behind the scenes",
    },
    {
      id: "gal-4",
      caption: "Produksi · Menunggu unggahan.",
      alt: "Produksi",
    },
  ],
  links: [
    {
      id: "link-linkedin",
      title: "LinkedIn",
      subtitle: "Profil profesional",
      url: "https://www.linkedin.com/",
      buttonLabel: "Buka tautan ↗",
    },
    {
      id: "link-email",
      title: "Email",
      subtitle: "Kontak profesional",
      url: "mailto:yusufhabibi99199@gmail.com",
      buttonLabel: "Kirim email ↗",
    },
    {
      id: "link-cv",
      title: "CV",
      subtitle: "Curriculum Vitae",
      placeholderText: "Dokumen dapat diunggah pada CMS",
    },
  ],
  instagram: [
    {
      id: "ig-1",
      title: "Instagram Journal",
      caption: "Belum ada postingan yang ditambahkan.",
      url: "https://www.instagram.com/",
    },
  ],
  contact: {
    eyebrow: "Mari terhubung",
    title: "Siap terlibat dalam\nproyek berikutnya.",
    intro:
      "Terbuka untuk kesempatan di bidang produksi siaran, live production, event technical, multimedia audiovisual, kolaborasi, dan proyek teknologi.",
    email: "yusufhabibi99199@gmail.com",
    whatsappUrl: "https://wa.me/6282277706242",
    whatsappLabel: "Hubungi melalui WhatsApp ↗",
    linkedinUrl: "https://www.linkedin.com/",
    linkedinLabel: "Profil profesional ↗",
    instagramUrl: "https://www.instagram.com/",
    instagramLabel: "Galeri & aktivitas ↗",
  },
};

