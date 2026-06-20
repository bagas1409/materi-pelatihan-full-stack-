# Hari 88: Deployment Server API ke Layanan Cloud
## Menghubungkan Server Node.js & Database Prisma ke Internet Agar Bisa Diakses dari Mana Saja

Selamat datang di Hari 88! Hari ini kita akan mempelajari cara melakukan **Deployment (Peluncuran)** server backend Node.js dan database PostgreSQL/MySQL kita ke layanan cloud hosting internet.

Selama ini, server backend Express kita hanya berjalan di komputer lokal (`localhost:5000`). Artinya, jika komputer kita dimatikan, aplikasi mobile di HP relawan tidak akan bisa menarik data stok darah sama sekali. Kita harus memindahkan server kita agar menyala terus 24 jam nonstop di internet publik menggunakan penyedia hosting cloud (seperti **Render**, **Railway**, atau **VPS Linux**).

---

## 1. Alur Peta Deployment Backend

### 💡 Analogi Dunia Nyata: "Menyewa Toko Fisik di Mall Terkenal"
*   **Proyek Lokal (Gudang Rumah Sendiri)**: Anda merakit obat dan kantong darah di garasi rumah Anda. Murah, tapi tidak ada pembeli luar kota yang tahu alamat rumah Anda, dan pagar rumah Anda kunci saat malam hari (Server mati saat komputer dimatikan).
*   **Deployment Cloud (Menyewa Kios di Mall)**: Anda menyewa petak toko kecil di pusat perbelanjaan terkenal yang buka 24 jam. Kios tersebut memiliki:
    *   **Alamat Publik Resmi (Domain URL)**: Papan nama toko luar yang bisa dicari navigasi ojek online (Contoh: `https://api-pmi.render.com`).
    *   **Pasokan Listrik Cadangan (Uptime 99.9%)**: Server dijaga ketat oleh staf mall agar tidak pernah mati lampu.
    *   **Koneksi Database Pusat**: Pipa saluran air bersih tersambung langsung ke tandon wadah penampungan air kota (Database Cloud Terpusat).

---

## 2. Pilihan Platform Deployment Backend Populer
1.  **Render (`render.com`)**: Sangat ramah pemula, gratis untuk kapasitas belajar, otomatis melakukan deployment ulang tiap kali kita melakukan `git push` ke GitHub.
2.  **Railway (`railway.app`)**: Sangat cepat untuk membuat database PostgreSQL dalam 1 klik, setup variabel lingkungan `.env` yang sangat praktis.
3.  **VPS (Virtual Private Server seperti DigitalOcean / Linode)**: Menyewa komputer server Linux kosong utuh. Kita bebas memasang Nginx, SSL HTTPS, dan database sendiri. Cocok untuk proyek skala besar dinas pemerintahan dengan anggaran mandiri.

---

## 3. Studi Kasus PMI: Deploy Express & Prisma ke Render

Berikut adalah checklist langkah deployment terstruktur:

### Langkah 1: Siapkan Berkas `package.json` Anda
Pastikan Anda memberi tahu Render perintah awal untuk menyalakan server Express. Cantumkan script `"start"` di file `package.json` backend Anda:

```json
{
  "name": "pmi-backend",
  "version": "1.0.0",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "build": "prisma generate" 
  },
  "dependencies": {
    "@prisma/client": "^5.0.0",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.1"
  }
}
```
*Catatan Penting: Render akan otomatis menjalankan perintah `npm run build` terlebih dahulu untuk merakit skema Prisma Client sebelum menyalakan server dengan perintah `npm start`.*

### Langkah 2: Unggah Kode ke GitHub
Buat repositori pribadi (Private Repository) di GitHub, lalu unggah seluruh file backend Anda ke sana (pastikan file `.env` dan folder `node_modules` sudah terdaftar di file `.gitignore` agar tidak ikut terunggah publik!).

### Langkah 3: Setup di Dashboard Render
1.  Buka web [render.com](https://render.com) dan daftarkan akun menggunakan email GitHub Anda.
2.  Klik tombol **`New +`** dan pilih **`Web Service`**.
3.  Sambungkan (Connect) repositori GitHub backend PMI Anda.
4.  Isi konfigurasi dasar berikut:
    *   **Name**: `pmi-backend-api`
    *   **Runtime**: `Node`
    *   **Build Command**: `npm install && npm run build`
    *   **Start Command**: `npm start`
5.  Klik menu tab **`Environment`** (Variabel Lingkungan) dan masukkan variabel penting dari file `.env` lokal Anda:
    *   `DATABASE_URL` $\rightarrow$ *Masukkan URL koneksi database PostgreSQL cloud Anda.*
    *   `JWT_SECRET` $\rightarrow$ *Masukkan kunci rahasia token JWT.*
6.  Klik **`Create Web Service`**. Render akan mulai mengunduh kode Anda dari GitHub dan merakitnya di awan. Setelah proses log selesai (biasanya memakan waktu 3 menit), Render akan memberikan tautan domain HTTPS publik gratis:
    ```
    https://pmi-backend-api.onrender.com
    ```
7.  Selamat! Server backend PMI Anda kini resmi meluncur online di internet. Ganti baseURL Axios di React/Mobile Anda dengan URL baru ini!

---

## 4. Latihan Soal Mandiri
1. Analisis mengapa file `.env` tidak boleh diunggah ke repositori GitHub.
2. Jelaskan bahaya keamanan yang mengancam kredensial database PMI jika kunci `DATABASE_URL` tidak sengaja terunggah ke repositori publik GitHub.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Bahaya Kebocoran Kredensial Database:
1.  **Mengapa .env Wajib Di-ignore**: File `.env` berisi data rahasia tingkat tinggi (password database, kunci enkripsi JWT, token API Payment Gateway). File ini harus tetap tinggal di komputer fisik developer lokal dan diinput secara manual di dashboard pengelola cloud hosting (Render/Railway).
2.  **Ancaman Hacker Bot Otomatis**: Hacker profesional memiliki program bot otomatis (*Web Scrapers*) yang merayap memindai miliaran baris kode di GitHub setiap detik mencari kata kunci bermotif `"postgresql://"` atau `"DATABASE_URL"`.
3.  **Dampak Kebobolan**: Jika kredensial terdeteksi bocor, bot hacker akan langsung menembus port database kita, mencuri data golongan darah pasien, mengacak-acak tabel stok, menghapus seluruh isi database (drop database), dan meninggalkan pesan ancaman ransomware pemerasan uang bitcoin di database kita. Oleh karena itu, menjaga keamanan file `.env` adalah harga mati.
