# Portofolio Nabil

Portofolio Muhammad Nabil Naufal Yakin, siswa Teknik Komputer dan Jaringan di SMK Negeri Rengel Tuban. Situs ini menampilkan proyek web, studi kasus implementasi, sertifikat, dan minat pada pengelolaan hotspot dasar dengan MikroTik (Winbox dan Mikhmon).

[Beranda](https://nabil-portfolio-sigma-ebon.vercel.app) · [Kebijakan privasi](https://nabil-portfolio-sigma-ebon.vercel.app/privacy)

## Teknologi dan struktur

Next.js 16 App Router, React 19, TypeScript, Turbopack, Tailwind CSS 4, shadcn/ui, Radix UI, Lucide, Motion, React Hook Form, Zod, dan Resend.

- `src/app/` memuat halaman, metadata, gambar Open Graph, sitemap, dan API kontak.
- `src/components/` memuat bagian halaman, penyedia bahasa, dan komponen UI.
- `src/data/` menyimpan teks ID/EN, proyek dan sertifikat dalam TypeScript.
- `src/lib/` memuat konfigurasi situs dan skema validasi bersama.
- `public/images/` menyimpan gambar proyek dan sertifikat.

## Keputusan teknis

- Pilihan ID/EN disimpan di localStorage jika tersedia dan dibaca setelah hidrasi. Bahasa awal adalah Indonesia.
- Skip link, dialog dengan pengelolaan fokus, dan dukungan pengurangan gerak membantu navigasi keyboard.
- Menu mobile, area sentuh, dan penyesuaian safe area mendukung layar kecil. Animasi latar hanya aktif mulai 768 px jika pengguna mengizinkan gerak.
- Header membatasi penyematan halaman, penafsiran tipe konten, informasi perujuk dan izin perangkat. Situs memakai URL kanonis, Open Graph dan JSON-LD Person.

## Formulir kontak

```text
React Hook Form + Zod
  -> POST /api/contact
  -> batas per IP (5 permintaan / 10 menit per instance)
  -> application/json, maksimum 10 KB, parsing JSON + Zod
  -> honeypot terisi? Berhenti tanpa mengirim email
  -> bersihkan baris baru pada nama untuk subjek
  -> Resend -> kotak masuk penerima
```

Penghitung tersimpan dalam memori tiap instance serverless. Batas tidak berlaku global. Aplikasi tidak memakai database untuk menyimpan pesan.

Konfigurasi pengiriman di lingkungan server, tanpa memasukkan rahasia ke Git.

| Variabel | Penggunaan |
| --- | --- |
| `RESEND_API_KEY` | Wajib untuk pengiriman email |
| `CONTACT_TO_EMAIL` | Wajib sebagai penerima |
| `CONTACT_FROM_EMAIL` | Opsional untuk mengganti pengirim bawaan |
| `NEXT_PUBLIC_SITE_URL` | Opsional untuk mengganti URL publik situs |

## Menjalankan secara lokal

Gunakan Node.js 22 dan npm dari root proyek.

```sh
npm ci
npm run dev
```

Buka http://localhost:3000. Halaman dapat dibuka tanpa konfigurasi Resend. Pengiriman pesan memerlukan kedua variabel wajib. Hentikan server pengembangan sebelum menjalankan build produksi di port yang sama.

```sh
npx tsc --noEmit
npm run lint
npm run build
npm start
```

Belum ada rangkaian tes otomatis di dalam repo. Periksa pilihan bahasa setelah muat ulang, navigasi keyboard, dialog bertingkat, dan validasi formulir saat melakukan review.

Lihat [catatan atribusi](THIRD_PARTY_NOTICES.md).
