# Hari 82: Keamanan API Tingkat Lanjut - Helmet & Rate Limiting
## Melindungi Server PMI dari Serangan DDOS & Spam Request Berlebih

Selamat datang di Hari 82! Hari ini kita akan mempelajari cara meningkatkan **Keamanan API Backend** menggunakan dua pustaka pengaman penting: **Helmet** dan **Express Rate Limit**.

Saat aplikasi PMI dirilis ke internet publik, server kita akan rawan diserang oleh bot jahat yang mencoba mengirimkan request miliaran kali per detik secara paksa (serangan brute-force / DDoS) untuk melumpuhkan database, atau mencoba mengendus celah header HTTP server. Kita akan memasang barikade pelindung otomatis.

---

## 1. Mengenal Pustaka Pelindung API

### 💡 Analogi Dunia Nyata: "Baju Zirah & Mesin Pintu Putar Tiket Otomatis"
*   **Helmet**: Seperti memasang **baju zirah baja** dan tameng di tubuh ksatria. Helmet menyembunyikan identitas mesin server kita (menghapus header `X-Powered-By: Express` yang memberi tahu hacker bahwa kita memakai Node.js) dan memasang detektor penangkal injeksi script jahat (XSS).
*   **Rate Limiting**: Seperti memasang **pintu putar besi otomatis** di gerbang loket PMI. Hanya boleh ada 1 orang yang masuk gerbang setiap 5 detik. Jika ada orang iseng mencoba memutar besi 100 kali dalam 1 detik $\rightarrow$ Mesin gerbang langsung terkunci otomatis, alarm berbunyi keras, dan orang tersebut ditahan di luar gerbang selama 15 menit. (Mencegah server hang akibat kebanjiran request).

---

## 2. Langkah Instalasi Pustaka
Ketik di terminal backend Express Anda:
```bash
npm install helmet express-rate-limit
```

---

## 3. Studi Kasus PMI: Mengamankan Rute Login & Request API

Kita akan mengonfigurasi Helmet untuk seluruh rute server, dan memasang Rate Limiter ketat khusus pada rute `/api/login` untuk mencegah hacker menebak password petugas berulang kali.

### Kode Contoh Lengkap:

```javascript
// src/server.js
const express = require('express');
const helmet = require('helmet'); // Impor Helmet
const rateLimit = require('express-rate-limit'); // Impor Rate Limiter
const app = express();
const PORT = 5000;

app.use(express.json());

// 1. PASANG HELMET (Melindungi Header HTTP)
// Otomatis menambal celah keamanan header browser
app.use(helmet());

// 2. BUAT LIMITER KETAT UNTUK RUTE LOGIN (Anti-Spam Tebak Password)
const pembatasLoginTegas = rateLimit({
    windowMs: 15 * 60 * 1000, // Batang waktu: 15 Menit (milidetik)
    max: 5, // Batas maksimal: Hanya boleh 5 kali mencoba login per IP!
    message: {
        sukses: false,
        kategori: "BLOCKED_SPAM",
        pesan: "Akses Ditolak: Terlalu banyak percobaan login gagal dari IP Anda. Mohon tunggu kembali 15 menit kemudian!"
    },
    standardHeaders: true, // Kembalikan info limit di header RateLimit-*
    legacyHeaders: false, // Matikan header X-RateLimit-* lama
});

// 3. BUAT LIMITER UMUM UNTUK RUTE LAIN (Anti-DDOS)
const pembatasUmum = rateLimit({
    windowMs: 1 * 60 * 1000, // Batas waktu: 1 Menit
    max: 60, // Maksimal 60 request per menit untuk rute data biasa
    message: {
        sukses: false,
        pesan: "Server sibuk: Batas kecepatan request terlampaui. Santai sejenak!"
    }
});

// Pasang pembatas umum ke seluruh rute API
app.use('/api', pembatasUmum);


// --- RUTE API EXPRESS ---

// Rute login menggunakan pembatas login tegas
app.post('/api/login', pembatasLoginTegas, (req, res) => {
    res.json({ sukses: true, pesan: "Verifikasi login berhasil diproses." });
});

// Rute data publik biasa
app.get('/api/stok-darah', (req, res) => {
    res.json({ sukses: true, data: "Daftar stok darah UDD." });
});

app.listen(PORT, () => {
    console.log(`Server Backend Aman berjalan di port ${PORT}`);
});
```

---

## 4. Latihan Soal Mandiri
1. Analisis parameter `windowMs` dan `max` pada konfigurasi `pembatasLoginTegas` di atas.
2. Jika Anda ingin membatasi agar rute pendaftaran event keliling (`POST /api/events`) hanya boleh diakses maksimal **10 kali dalam waktu 5 menit**, tuliskan rincian objek konfigurasi rate limiter-nya secara tepat.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode konfigurasi limiter latihan solusi yang benar:

```javascript
// Solusi Limiter Event 5 Menit
const pembatasDaftarEvent = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 Menit (5 * 60 detik * 1000 milidetik)
    max: 10, // Maksimal 10 kali request
    message: {
        sukses: false,
        pesan: "Pendaftaran terlalu cepat! Mohon tunggu beberapa menit sebelum mendaftarkan event baru."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Pemasangan di rute
router.post('/events', pembatasDaftarEvent, controller.buatEventBaru);
```
*Mengapa header X-Powered-By harus disembunyikan oleh Helmet?:* Secara default, Express menyisipkan header `X-Powered-By: Express` di setiap respon server. Informasi ini memberi tahu para hacker jenis mesin yang kita pakai. Jika hacker mengetahui kita menggunakan Express versi tertentu yang memiliki bug keamanan yang belum ditambal, mereka bisa menyerang server kita dengan mudah. Menyembunyikan identitas mesin adalah aturan nomor satu dalam keamanan cyber (*Security through obscurity*).
*Bagaimana rate-limit mendeteksi perangkat pengguna?:* Pustaka `express-rate-limit` mencatat nomor **IP Address (Internet Protocol)** dari setiap koneksi internet client yang masuk. Jika nomor IP yang sama melakukan request melebihi angka `max` dalam batas waktu `windowMs` yang ditentukan, IP tersebut akan ditandai hitam (blacklist) sementara oleh server.
