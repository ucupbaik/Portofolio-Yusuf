import { PortfolioData } from "@/types/portfolio";

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  hero: {
    status: "",
    eyebrow: "",
    headlineLine1: "Muhammad",
    headlineHighlight: "Yusuf Habibi.",
    headlineLine2: "",
    description:
      "Halo! Aku lulusan Teknik Telekomunikasi yang aktif di dunia broadcasting, live production, dan event technical direction—senang menghubungkan tim, perangkat, dan alur acara biar setiap momen berjalan mulus.",
    photoUrl: "/images/yusuf-hero.jpg",
    photoAlt:
      "Foto utama Muhammad Yusuf Habibi mengenakan rompi merah Telkom University di alam terbuka",
    photoName: "Muhammad Yusuf Habibi, S.T.",
    photoTagline: "Broadcasting · Technical Direction · AV Production",
  },
  about: {
    eyebrow: "Kenalan yuk",
    title: "Teknologi & jalannya acara.",
    intro:
      "Lulusan Teknik Telekomunikasi dengan pengalaman produksi siaran, acara, dan multimedia audiovisual di kegiatan kampus, konferensi nasional, hingga internasional.",
    profileParagraph1:
      "Aku terbiasa kerja di lapangan sebagai Technical Director maupun Show Coordinator di berbagai acara—mulai dari seminar, wisuda, acara korporat, turnamen esports, sampai konser—bareng tim panggung, multimedia, audio, dan visual.",
    profileParagraph2:
      "Sekarang aku terus mendalami dunia broadcasting, television production, live streaming, production house, dan event production, serta terbuka banget untuk kolaborasi atau project seru lainnya.",
    focusItems: [
      {
        title: "Produksi siaran langsung",
        description:
          "multi-kamera (Blackmagic ATEM, OBS, vMix), video routing, encoding & redundansi",
      },
      {
        title: "Arahan teknis & acara",
        description:
          "technical direction, show calling, sinkronisasi rundown, panggung & kru",
      },
      {
        title: "Integrasi audiovisual",
        description:
          "audio mixer, LED/videotron, hybrid event & pemantauan jaringan/bandwidth",
      },
      {
        title: "Operasional & mitigasi",
        description:
          "koordinasi vendor, logistik, dry run & troubleshooting real-time zero-downtime",
      },
      {
        title: "Kemampuan bahasa",
        description:
          "Bahasa Indonesia (Aktif) · Bahasa Inggris (Dasar–Menengah; EPrT Score 403)",
      },
    ],
  },
  experiences: [
    {
      id: "exp-meepo",
      date: "15 Januari 2023 — Sekarang · Freelance",
      organization: "Meepo Digital Projek — Purwokerto, Jawa Tengah",
      role: "Event Specialist & Technical Coordinator (Freelance)",
      description:
        "Bertindak sebagai Technical Director dan Show Coordinator pada 5 jenis acara (seminar, wisuda, acara korporat, turnamen esports, konser) dengan menyelaraskan rundown bersama tim panggung, multimedia, audio, dan visual. Mengoperasikan live streaming multi-kamera (Blackmagic ATEM Switcher, OBS Studio, vMix), mengelola video routing, encoding, sistem cadangan (redundancy), koordinasi vendor dan kru lapangan, serta menangani gangguan sinyal video, audio, dan jaringan secara real-time.",
    },
    {
      id: "exp-internship",
      date: "01 Agustus 2023 — 31 Januari 2026 · Magang",
      organization:
        "Telkom University Purwokerto — Advance Learning & Pusat Bahasa",
      role: "Multimedia & E-Learning Support Intern",
      description:
        "Mendukung operasional 4 komponen teknologi kampus (sistem e-learning, perangkat audiovisual, encoding, dan live streaming) untuk menunjang pembelajaran digital dan acara hybrid. Melakukan identifikasi dan troubleshooting pada 3 area teknis (jaringan, perangkat audiovisual, platform pembelajaran digital), serta mendokumentasikan analisis akar permasalahan dan prosedur penyelesaian.",
    },
    {
      id: "exp-aslab",
      date: "01 September 2024 — 30 Juni 2025 · 2 Semester Akademik",
      organization: "Telkom University Purwokerto",
      role: "Asisten Laboratorium E-Learning",
      description:
        "Menangani 2 aspek kesiapan fasilitas laboratorium (perangkat keras dan perangkat lunak multimedia) melalui persiapan, konfigurasi, kalibrasi, dan pemeliharaan sebelum praktikum. Mendampingi mahasiswa selama praktikum pada Semester Ganjil & Genap 2024/2025 serta memastikan ketersediaan dan fungsi perangkat sebelum dan sesudah praktikum.",
    },
  ],
  skillGroups: [
    {
      id: "skill-broadcast",
      title: "Produksi siaran & streaming",
      items: [
        "Broadcast & Live Production",
        "Multi-Camera Production",
        "Video Switching (Blackmagic ATEM)",
        "Video Routing & Encoding",
        "Live Streaming (OBS Studio & vMix)",
        "Wirecast",
        "Redundansi",
      ],
    },
    {
      id: "skill-direction",
      title: "Arahan teknis & manajemen acara",
      items: [
        "Event Production Management",
        "Technical Direction",
        "Technical Show Direction",
        "Show Calling",
        "Rundown Management & Synchronization",
        "Stage Management",
        "Event Logistics",
        "Vendor Management",
        "Crew Coordination",
      ],
    },
    {
      id: "skill-av",
      title: "Audio visual & infrastruktur",
      items: [
        "Audio-Visual Integration",
        "Audio Mixer & LED/Videotron Integration",
        "Hybrid Event Production",
        "Production Equipment Setup",
        "LAN/WLAN",
        "Bandwidth",
      ],
    },
    {
      id: "skill-software",
      title: "Perangkat lunak & produksi konten",
      items: [
        "Blackmagic ATEM Switcher",
        "OBS Studio",
        "vMix",
        "Wirecast",
        "Adobe Premiere Pro",
        "After Effects",
        "Canva",
      ],
    },
  ],
  personalSkills: [
    "Kepemimpinan",
    "Koordinasi Tim",
    "Komunikasi",
    "Manajemen Waktu",
    "Pemecahan Masalah",
    "Kerja Sama Tim",
    "Adaptabilitas",
    "Ketelitian",
    "Pengambilan Keputusan",
    "Manajemen Tekanan",
    "Bahasa Indonesia (Aktif)",
    "Bahasa Inggris (EPrT 403)",
  ],
  projects: [
    {
      id: "agers",
      badgeTitle: "AGERS & OETIC 2025",
      badgeSubtitle: "Konferensi Internasional · Hybrid",
      meta: "10–13 Desember 2025 · Purwokerto",
      title: "Konferensi Internasional AGERS & OETIC 2025",
      summary:
        "Technical Lead & Live Streaming Operator. Memimpin operasional teknis siaran langsung konferensi internasional berformat hybrid selama 4 hari.",
      role: "Technical Lead & Live Streaming Operator",
      responsibility:
        "Memimpin operasional teknis siaran langsung konferensi internasional berformat hybrid, meliputi konfigurasi perangkat penyiaran, pemantauan jaringan, serta pengaturan alokasi bandwidth.",
      challenge:
        "Mengawasi kesiapan perangkat dan menjaga kelancaran transisi antara sesi luring dan daring selama 4 hari pelaksanaan konferensi.",
      approach:
        "Persiapan perangkat terstruktur, pemantauan jaringan aktif, alokasi bandwidth terukur, serta koordinasi teknis lintas sesi luring–daring.",
    },
    {
      id: "centive",
      badgeTitle: "CENTIVE 2023–2025",
      badgeSubtitle: "Konferensi Nasional · 3 Edisi",
      meta: "18 November 2023 · 16 November 2024 · 15 November 2025",
      title: "Konferensi Nasional CENTIVE",
      summary:
        "Technical Lead & Live Streaming Operator pada 3 edisi (2023, 2024, 2025) dengan capaian status siaran zero-downtime.",
      role: "Technical Lead & Live Streaming Operator (3 Edisi)",
      responsibility:
        "Mengarahkan tim teknis pada tiga edisi konferensi untuk mengelola infrastruktur multimedia, alur presentasi hybrid, dan siaran langsung sesi pleno maupun paralel dengan status zero-downtime.",
      challenge:
        "Menyinkronkan rundown bersama panitia, mengintegrasikan tata suara dan visual (proyektor/videotron), serta menjaga stabilitas bandwidth bagi peserta luring dan daring.",
      approach:
        "Koordinasi teknis lintas tim, sinkronisasi rundown presisi, integrasi AV menyeluruh, dan pemantauan stabilitas bandwidth secara berkelanjutan.",
    },
    {
      id: "comnetsat",
      badgeTitle: "IEEE COMNETSAT 2024",
      badgeSubtitle: "Konferensi Internasional",
      meta: "20–22 November 2024 · Mataram, Lombok",
      title: "IEEE COMNETSAT 2024",
      summary:
        "Technical & Live Streaming Operator (Staf Divisi Event). Menyelaraskan tim audiovisual, live streaming, dan konfigurasi LAN/WLAN.",
      role: "Technical & Live Streaming Operator · Staf Divisi Event",
      responsibility:
        "Menyelaraskan kerja tim audiovisual dan live streaming selama konferensi berlangsung serta mengonfigurasi jaringan LAN/WLAN beserta manajemen bandwidth.",
      challenge:
        "Menjaga kestabilan koneksi jaringan dan sinkronisasi tim audiovisual pada acara konferensi internasional.",
      approach:
        "Konfigurasi jaringan LAN/WLAN terdedikasi, pengaturan manajemen bandwidth, dan koordinasi intensif tim AV–streaming.",
    },
    {
      id: "launch",
      badgeTitle: "GRAND LAUNCHING TEL-U",
      badgeSubtitle: "Acara Institusi · Zero-Downtime",
      meta: "15 Oktober 2024 · Telkom University Purwokerto",
      title: "Grand Launching Telkom University Purwokerto",
      summary:
        "Tim Backstage (Divisi Acara). Mengeksekusi siaran langsung institusi, integrasi audio–videotron, dan gladi bersih hingga zero-downtime.",
      role: "Tim Backstage (Divisi Acara)",
      responsibility:
        "Mengeksekusi siaran langsung berskala institusi dengan integrasi sistem audio dan videotron serta memandu gladi bersih (dry run) bersama tim produksi dan vendor.",
      challenge:
        "Memastikan seluruh sistem siaran, audio, dan videotron berjalan selaras tanpa gangguan pada acara peresmian institusi.",
      approach:
        "Pelaksanaan dry run menyeluruh bersama tim produksi dan vendor hingga tercapai performa zero-downtime.",
    },
    {
      id: "esports",
      badgeTitle: "ESPORTS BROADCAST",
      badgeSubtitle: "UKM Esports · Nasional",
      meta: "01 Oktober 2022 — 30 September 2025 · Tel-U Purwokerto",
      title: "Turnamen Esports & Organisasi",
      summary:
        "Wakil Ketua & Staf EO UKM Esports Tel-U. Menyelenggarakan turnamen universitas hingga nasional serta operasional siaran kompetisi.",
      role: "Wakil Ketua (2024–2025) · Staf Event Organizer (2022–2024)",
      responsibility:
        "Menggerakkan divisi internal dan program kerja tahunan UKM, serta menyelenggarakan turnamen esports tingkat universitas hingga nasional termasuk operasional siaran kompetisi.",
      challenge:
        "Mengelola dinamika kompetisi multi-tim sekaligus menjaga kualitas operasional siaran langsung pertandingan.",
      approach:
        "Koordinasi divisi internal, manajemen turnamen terstruktur, dan dukungan teknis siaran kompetisi.",
    },
    {
      id: "iot",
      badgeTitle: "CAPSTONE DESIGN · IoT",
      badgeSubtitle: "ESP32 · YOLO · MQTT",
      meta: "15 Januari 2026 · Ketua Tim · Tel-U Purwokerto",
      title: "Sistem Pemilah Sampah Otomatis Berbasis IoT",
      summary:
        "Purwarupa ESP32 + kamera YOLO (plastik, kertas, kaleng), sensor ultrasonik, servo, komunikasi MQTT, dan aplikasi seluler real-time.",
      role: "Ketua Tim – Capstone Design",
      responsibility:
        "Memimpin perancangan, pengembangan, dan pengujian purwarupa pemilah sampah otomatis berbasis ESP32 dan kamera dengan model computer vision YOLO untuk mengklasifikasikan plastik, kertas, dan kaleng.",
      challenge:
        "Mengintegrasikan 3 komponen utama (sensor ultrasonik, aktuator servo pemisah, protokol MQTT) dengan pemantauan status dan hasil pemilahan secara real-time di aplikasi seluler.",
      approach:
        "Pengembangan modular perangkat keras–lunak, kalibrasi deteksi YOLO & servo, serta integrasi komunikasi MQTT ke aplikasi pemantauan seluler.",
    },
  ],
  organizations: [
    {
      id: "org-esports-wk",
      date: "01 Oktober 2024 — 30 September 2025",
      organization: "UKM Esports — Telkom University Purwokerto",
      role: "Wakil Ketua",
      description:
        "Menggerakkan divisi internal serta pelaksanaan program kerja tahunan UKM, dan menyelenggarakan turnamen esports tingkat universitas hingga nasional termasuk operasional siaran kompetisi.",
    },
    {
      id: "org-esports-eo",
      date: "01 Oktober 2022 — 30 September 2024",
      organization: "UKM Esports — Telkom University Purwokerto",
      role: "Staf Event Organizer",
      description:
        "Berpartisipasi dalam penyelenggaraan turnamen esports dan operasional siaran kompetisi.",
    },
    {
      id: "org-pkkmb",
      date: "14 September 2023 — 20 September 2025",
      organization: "PKKMB — Telkom University Purwokerto",
      role: "Staf Divisi Logistik (2023) → Koordinator Divisi Logistik (2024–2025)",
      description:
        "Pada 2023 mendata kebutuhan serta memeriksa & menyimpan inventaris. Pada 2024–2025 melakukan audit kebutuhan, negosiasi vendor, pengawasan arus perlengkapan, pemetaan zona kegiatan, simulasi pergerakan, serta penyusunan mitigasi risiko.",
    },
    {
      id: "org-satria",
      date: "01 Agustus 2023 — 30 Agustus 2025",
      organization: "Satria Muda — Telkom University Purwokerto",
      role: "Staf Divisi PDD",
      description:
        "Mengabadikan momen kegiatan melalui fotografi serta memastikan perlengkapan dan peralatan pendukung berfungsi dengan baik.",
    },
    {
      id: "org-pemira",
      date: "01 Desember 2022 — 20 Desember 2023",
      organization: "PEMIRA — Telkom University Purwokerto",
      role: "Staf Divisi IT Team (2022) · Staf Biro Kominfo (2023)",
      description:
        "Menyiapkan dan mengelola sistem pemungutan suara elektronik serta memelihara jaringan (2022). Mempublikasikan jadwal, sosialisasi kandidat, mengelola media sosial, dan mengatur teknis penyiaran langsung debat (2023).",
    },
  ],
  capstone: {
    eyebrow: "Pengalaman proyek · Capstone Design",
    title: "Sistem Pengklasifikasi & Pemisah\nSampah Anorganik Otomatis IoT.",
    subtitle: "2026 · Ketua Tim · Telkom University Purwokerto",
    objective:
      "Memimpin perancangan, pengembangan, dan pengujian purwarupa sistem pemilah sampah otomatis berbasis mikrokontroler ESP32 dan kamera dengan model computer vision YOLO untuk mengklasifikasikan 3 jenis sampah (plastik, kertas, dan kaleng), terintegrasi dengan aplikasi pemantauan seluler secara real-time.",
    components: [
      "ESP32",
      "Kamera",
      "YOLO Computer Vision",
      "Sensor Ultrasonik",
      "Aktuator Servo",
      "Protokol MQTT",
      "Aplikasi Seluler",
    ],
    steps: [
      {
        title: "1. Deteksi Visual",
        description: "kamera mengambil citra sampah anorganik",
      },
      {
        title: "2. Klasifikasi YOLO",
        description: "model computer vision mengenali plastik, kertas, atau kaleng",
      },
      {
        title: "3. Pengukuran",
        description: "sensor ultrasonik mendeteksi keberadaan & kapasitas",
      },
      {
        title: "4. Pemilahan Otomatis",
        description: "aktuator servo mengarahkan sampah ke kompartemen sesuai kelas",
      },
      {
        title: "5. Pemantauan Real-Time",
        description: "status perangkat & hasil pemilahan dikirim via MQTT ke aplikasi seluler",
      },
    ],
  },
  educations: [
    {
      id: "edu-telu",
      period: "01 September 2022 — 30 Agustus 2026",
      institution: "Telkom University Purwokerto",
      program: "Sarjana Teknik (S.T.), Teknik Telekomunikasi",
      gpa: "IPK: 3.56 / 4.00",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Telkom+University+Purwokerto",
      mapLabel: "Lihat lokasi kampus di Google Maps",
    },
    {
      id: "edu-smk",
      period: "15 Juli 2019 — 30 Juni 2022",
      institution: "SMK Telkom 1 Medan",
      program: "Teknik Komputer dan Jaringan",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=SMK+Telkom+1+Medan",
      mapLabel: "Lihat lokasi sekolah di Google Maps",
    },
  ],
  certificates: [
    {
      id: "cert-eprt",
      icon: "E",
      title: "EPrT — English Proficiency Test",
      subtitle:
        "Telkom University Language Center · Skor 403 (berlaku s.d. 17 Juni 2028)",
      meta: "Skor 403 · Berlaku s.d. 17 Juni 2028",
      detail:
        "Sertifikat kemampuan bahasa Inggris resmi yang diselenggarakan oleh Telkom University Language Center dengan skor 403.",
    },
    {
      id: "cert-internship",
      icon: "IN",
      title: "Sertifikat Student Internship",
      subtitle:
        "Advance Learning & Pusat Bahasa — Telkom University Purwokerto",
      meta: "01 Agustus 2023 — 31 Januari 2026 · Multimedia & E-Learning Support",
      detail:
        "Sertifikat magang resmi pada unit Advance Learning & Pusat Bahasa, Telkom University Purwokerto dalam mendukung sistem e-learning, perangkat audiovisual, encoding, dan live streaming.",
    },
    {
      id: "cert-aslab",
      icon: "LAB",
      title: "Sertifikat Asisten Laboratorium E-Learning",
      subtitle:
        "Telkom University Purwokerto · Semester Ganjil & Genap 2024/2025",
      meta: "01 September 2024 — 30 Juni 2025 · 2 Semester Akademik",
      detail:
        "Penugasan resmi sebagai Asisten Laboratorium E-Learning pada Semester Ganjil & Genap 2024/2025 dalam kesiapan perangkat keras/lunak multimedia dan pendampingan praktikum.",
    },
    {
      id: "cert-ops",
      icon: "OPS",
      title: "Coordinator Logistics and Operations",
      subtitle: "Telkom Orientation Days 2025",
      meta: "15 September 2025 · Telkom Orientation Days",
      detail:
        "Penugasan sebagai Coordinator Logistics and Operations pada kegiatan Telkom Orientation Days 2025.",
    },
    {
      id: "cert-st",
      icon: "ST",
      title: "Surat Tugas Resmi (2024–2025)",
      subtitle:
        "FLS2N 2024, Visi Misi Tel-U, Tim FOH CALMS/CECOND/CeLVI, Divisi Live Stream CENTIVE 2024, Operator Workshop Akreditasi LAM INFOKOM, Workshop Kampus Ramah Disabilitas & Central Java Student Leader Summit 2025",
      meta: "Januari 2024 — Desember 2025 · Penugasan Institusional",
      detail:
        "Kumpulan surat tugas resmi tahun 2024–2025 meliputi: FLS2N 2024, Visi Misi Tel-U, Tim FOH CALMS/CECOND/CeLVI, Divisi Live Stream CENTIVE 2024, Operator Workshop Akreditasi LAM INFOKOM, Workshop Kampus Ramah Disabilitas, dan Central Java Student Leader Summit 2025.",
    },
  ],
  gallery: [
    {
      id: "gal-1",
      caption: "Profil · Muhammad Yusuf Habibi",
      alt: "Foto utama Muhammad Yusuf Habibi",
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
      id: "link-cv",
      title: "CV",
      subtitle: "Curriculum Vitae",
      placeholderText: "Dokumen dapat diunggah pada CMS",
    },
    {
      id: "link-showreel",
      title: "Showreel & Dokumentasi",
      subtitle: "Portofolio Produksi & Live Event",
      placeholderText: "Tautan video / drive dapat ditambahkan di CMS",
    },
    {
      id: "link-capstone",
      title: "Capstone Design IoT",
      subtitle: "Dokumentasi Teknis & Purwarupa",
      placeholderText: "Tautan repositori / laporan dapat ditambahkan di CMS",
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
      "Terbuka untuk kesempatan di bidang broadcasting, television production, live streaming, production house, event production, dan proyek teknologi lainnya.",
    email: "yusufhabibi99199@gmail.com",
    whatsappUrl: "https://wa.me/6282277706242",
    whatsappLabel: "+62 822-7770-6242",
    linkedinUrl: "https://www.linkedin.com/",
    linkedinLabel: "Muhammad Yusuf Habibi",
    instagramUrl: "https://www.instagram.com/",
    instagramLabel: "@yusufhabibi",
  },
};
