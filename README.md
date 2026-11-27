# Portofolio Muhammad Yusuf Habibi (Next.js + Vercel + PostgreSQL)

Aplikasi portofolio lengkap dengan **CMS aktif** dan **penyimpanan database PostgreSQL** yang siap di-deploy ke **Vercel**.

## Fitur Utama

- **Tampilan Portofolio Lengkap**: Hero, Tentang Saya, Pengalaman, Kompetensi, Proyek Terpilih, Organisasi, Capstone IoT, Pendidikan, Sertifikat, Galeri, Tautan Pilihan, Instagram Journal, dan Kontak.
- **Database PostgreSQL (Neon / Vercel Postgres)**:
  - Tabel `portfolio_content` dan `contact_messages` dibuat otomatis saat pertama kali aplikasi diakses.
  - Data awal portofolio otomatis terisi (*auto-seed*) saat database masih kosong.
  - Form kontak di bagian bawah halaman langsung menyimpan pesan pengunjung ke database.
- **CMS Pengelola Aktif**:
  - Klik logo **`YH.`** di pojok kiri atas untuk membuka login CMS.
  - Autentikasi aman menggunakan cookie `HttpOnly` JWT (`jose`).
  - Dapat mengedit Profil & Hero, Tentang, Pengalaman, Proyek (termasuk upload foto), Organisasi, Galeri Foto, Sertifikat, Tautan, Instagram, Pendidikan, Kontak, serta membaca/menghapus **Pesan Masuk**.

---

## Cara Deploy ke Vercel + Database

1. **Upload proyek `portfolio-yusuf` ke GitHub** (atau deploy langsung via Vercel CLI).
2. Buka dashboard **Vercel** → **Add New Project** → pilih repository `portfolio-yusuf`.
3. **Tambahkan Database**:
   - Di halaman proyek Vercel, buka tab **Storage** → **Create Database** → pilih **Neon** (Postgres).
   - Hubungkan database tersebut ke proyek Anda. Vercel akan otomatis mengisi `DATABASE_URL` dan `POSTGRES_URL` ke Environment Variables.
4. **Atur Environment Variables CMS** (di Vercel → **Settings** → **Environment Variables**):
   - `ADMIN_USERNAME` = username pilihan Anda (misal `yusuf`)
   - `ADMIN_PASSWORD` = kata sandi yang kuat
   - `CMS_JWT_SECRET` = string acak minimal 32 karakter
5. **Redeploy** proyek di Vercel. Selesai!

---

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env.local
npm run dev
```

Jika `DATABASE_URL` belum diisi saat development lokal, aplikasi otomatis menggunakan penyimpanan file sementara di `data/portfolio.json`. Untuk produksi di Vercel, pastikan `DATABASE_URL` / `POSTGRES_URL` sudah terhubung.
