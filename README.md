# Bloomy — Kesehatan Jiwa, Gizi Kemenkes RI & Keluarga Indonesia (Tri Bahasa ID / EN / KO)

Aplikasi web mobile-first berbasis **Vite + React + Tailwind CSS** yang memadukan pendampingan kesehatan jiwa, kurikulum kesehatan terbaru **Kementerian Kesehatan RI**, edukasi **Behavioral Intelligence (Kecerdasan Perilaku)**, dukungan darurat **SOS**, laporan mingguan **Monitoring Orang Tua**, integrasi **Paket Langganan & Kuota Penggunaan**, serta dukungan penuh **Tri Bahasa (Indonesia / English / 한국어)**.

---

## Fitur Utama

- **Tri Bahasa Instan (`ID` · `EN` · `KO`)**: Pengalihan bahasa seketika untuk Bahasa Indonesia, English, dan 한국어 (Korean) melalui header desktop, status bar ponsel, halaman penyambutan, dan pengaturan profil — lengkap dengan sinkronisasi `<html lang>`, tipografi `Noto Sans KR`, serta input IME aman (`isComposing`).
- **Penyambutan 3 Langkah**: Personalisasi nama panggilan, suasana hati awal, fokus kesehatan Kemenkes RI, dan gaya konsultasi pilihan.
- **Beranda (Taman Sehat Bloomy)**: Maskot Bloomy interaktif, pelacak suasana hati harian (`Mekar/Bloom/활짝`, `Cerah/Sunny/맑음`, `Berawan/Cloudy/흐림`, `Sendu/Rainy/우울`, `Lelah/Tired/피곤`), Quest Harian **GERMAS & Isi Piringku** dengan tanaman tumbuh 4 tahap, pelacak hidrasi 8 gelas, Gaya Hidup Hijau (CO₂), kartu progres **Kurikulum Kemenkes & Behavioral Intelligence**, dan latihan napas 4-7-8 / Box / 60 detik.
- **Tenaga Ahli Domestik Indonesia (5 Profesi Ber-STR Aktif)**:
  1. **Psikolog Klinis** — `Rania Pratiwi, M.Psi., Psikolog` (SIPP HIMPSI · Jakarta)
  2. **Psikiater** — `dr. Dimas Mahendra, Sp.KJ` (PDSKJI · Bandung)
  3. **Dokter Umum** — `dr. Nadya Kusuma` (Dokter Umum ILP · IDI · Surabaya)
  4. **Ahli Gizi / Dietisien** — `Ayu Wulandari, S.Gz., Dietisien (RD)` (PERSAGI · Yogyakarta)
  5. **Dokter Gizi Klinik** — `dr. Reza Pratama, Sp.GK` (PDGKI · Jakarta)
- **Jadwal Konsultasi (WIB & Rupiah)**: Pemesanan jadwal berbasis slot WIB, format Video/Audio/Chat, kartu tiket berlekuk, dan sinkronisasi langsung dengan kuota sesi mingguan.
- **Refleksi & Edukasi (Kurikulum Kemenkes RI & Behavioral Intelligence)**:
  - **Jurnal & Mood**: Grafik Mood Bloom 7 hari interaktif dan catatan refleksi harian.
  - **Kurikulum & BI**: 3 modul **Kemenkes RI** (*P3LP & Healing119.id*, *Isi Piringku & Batas G4-G1-L5*, *GERMAS, Tidur & Cek Kesehatan Gratis*) dan 3 modul **Behavioral Intelligence** (*Lingkar Kebiasaan*, *Jeda 6 Detik & Teknik STOP*, *Micro-Habits & Habit Stacking Keluarga*) lengkap dengan kuis pemahaman dan tombol 1-klik **Jadikan Quest Harian**.
- **SOS Darurat 24/7 & Hotline Indonesia**: Hitung mundur aman 3 detik, notifikasi ke Wali Utama (`Ibu Sari`), Wali Kedua (`Pak Budi`, di paket *Keluarga Peduli*), eskalasi Psikolog on-call, serta akses gratis hotline resmi **Healing119.id (119 ext. 8)**, **112**, **SAPA 129**, dan **PSC 119**.
- **Keluarga (Monitoring Orang Tua & Kuota Langganan)**:
  - **Laporan Mingguan**: Indeks Kesejahteraan (0–100), grafik SVG mood + penanda kejadian SOS, progres modul Kurikulum Kemenkes & BI, kontrol privasi teks jurnal, kirim Catatan Semangat ke Beranda anak, dan ekspor ringkasan `.txt` / salin ke WhatsApp dalam ID/EN/KO.
  - **Paket & Kuota**: `Tunas Gratis (Rp0)`, `Bloomy Plus (Rp79.000/bln)`, dan `Keluarga Peduli (Rp149.000/bln)` dengan meteran kuota mingguan real-time.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Perintah lainnya:
- `npm run lint` — Menjalankan pemeriksaan Oxlint (`0` error & warning)
- `npm run build` — Membangun bundle produksi ke folder `dist/`
- `npm run preview` — Pratinjau hasil build produksi

---

## Cara Push ke GitHub & Deploy ke Vercel via VS Code

1. Ekstrak `bloomy-app.zip` dan buka folder `bloomy-app/` di **VS Code** (`File → Open Folder`).
2. Jalankan terminal terintegrasi VS Code (`Ctrl + ~`), lalu verifikasi dependensi & build:
   ```bash
   npm install
   npm run build
   ```
3. Inisialisasi Git & push ke GitHub (bisa via panel **Source Control** di VS Code atau terminal):
   ```bash
   git init
   git add .
   git commit -m "feat: rilis Bloomy Tri Bahasa ID/EN/KO (Kemenkes RI, 5 profesi, BI, SOS, Monitoring & Langganan)"
   git branch -M main
   git remote add origin https://github.com/<username>/<nama-repo>.git
   git push -u origin main
   ```
4. Buka [vercel.com](https://vercel.com), klik **Add New → Project**, pilih repositori GitHub Anda. Vercel akan otomatis mendeteksi **Vite** (`vercel.json` sudah disertakan), lalu klik **Deploy**.
