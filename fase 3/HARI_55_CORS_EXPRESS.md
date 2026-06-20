# Hari 55: Penanganan Lintas Asal CORS di Express
## Mengizinkan Aplikasi Frontend React Mengambil Data dari Server Backend Aman

Selamat datang di Hari 55! Ini adalah hari terakhir rangkaian modul **Fase 3 (Backend API & Security)** kita. 

Hari ini kita akan mempelajari cara mengatasi error legendaris yang paling sering dialami programmer saat mencoba menghubungkan web Frontend React ke server Backend Node.js: **CORS (Cross-Origin Resource Sharing) Error**.

---

## 1. Apa itu CORS?

### 💡 Analogi Dunia Nyata: "Satpam Kedutaan Besar Asing"
Bayangkan Anda adalah warga negara Indonesia (Origin A: `http://localhost:3000` / Frontend React).
* Anda ingin meminta berkas rahasia dari dalam **Gedung Kedutaan Besar Jepang** (Origin B: `http://localhost:5000` / Backend Express).
* Di pintu kedutaan, satpam menahan Anda: *"Maaf, demi keamanan nasional, kami memblokir semua orang dari luar negara Jepang yang meminta dokumen secara langsung, kecuali negara Anda terdaftar di daftar negara sahabat kami!"*
* Kebijakan pemblokiran ini di browser internet dinamakan **Same-Origin Policy**.
* **CORS** adalah sertifikat izin tertulis yang dipasang oleh Kedutaan Jepang di pintu gerbang yang berbunyi: *"Kami mengizinkan warga dari negara Indonesia (`localhost:3000`) untuk meminta dokumen tertentu di gedung kami."*

Jika server backend Anda tidak memasang sertifikat CORS ini, browser internet (seperti Chrome/Firefox) akan otomatis memblokir semua data yang dikirim dari backend menuju React, memunculkan error merah besar di console browser: **`Access to fetch at ... has been blocked by CORS policy`**.

---

## 2. Cara Memasang CORS di Express

Untuk mengizinkan akses lintas asal, kita menggunakan pustaka Express middleware bernama `cors`.

### Langkah 1: Install Paket CORS
Ketik di terminal backend Anda:
```bash
npm install cors
```

### Langkah 2: Kode Contoh Konfigurasi Aman

```javascript
// src/server.js
const express = require('express');
const cors = require('cors'); // Impor pustaka CORS
const app = express();
const PORT = 5000;

app.use(express.json());

// === KONFIGURASI MIDDLEWARE CORS ===

// Cara 1: Mengizinkan SEMUA domain luar (Bebas / Kurang Aman untuk Produksi)
// app.use(cors());

// Cara 2: Mengizinkan domain spesifik (Sangat Aman & Direkomendasikan)
const konfigurasiCorsAman = {
    // Hanya izinkan domain Frontend React kita yang boleh meminta data
    origin: 'http://localhost:3000', 
    
    // Tentukan metode request HTTP yang diizinkan masuk
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    
    // Izinkan client mengirim header tambahan seperti Authorization JWT
    allowedHeaders: ['Content-Type', 'Authorization'],
    
    // Memberikan respon status sukses 204 pada preflight request browser
    optionsSuccessStatus: 200
};

// Pasang middleware CORS dengan konfigurasi aman
app.use(cors(konfigurasiCorsAman));


// --- RUTE API PMI ---
app.get('/api/uji-koneksi', (req, res) => {
    res.json({
        sukses: true,
        pesan: "Koneksi lintas asal (CORS) sukses! Frontend React dan Backend Express terhubung harmonis."
    });
});

app.listen(PORT, () => {
    console.log(`Server Backend PMI dengan CORS aktif berjalan di port ${PORT}`);
});
```

---

## 3. Latihan Soal Mandiri
1. Buatlah file server Express minimalis bernama `server_multi_origin.js` di port `8080`.
2. Konfigurasikan CORS agar mengizinkan akses dari **dua domain** asal yang berbeda sekaligus:
   * `http://localhost:3000` (React Web Petugas)
   * `http://localhost:3001` (React Web RS Rekanan)
   * *Petunjuk*: Gunakan fungsi pemfilteran array pada parameter `origin` di objek konfigurasi CORS (contoh: `origin: function(origin, callback) { ... }` atau langsung passing array string `origin: ['url1', 'url2']`).
3. Tulis kodenya secara lengkap.

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// server_multi_origin.js
const express = require('express');
const cors = require('cors');
const app = express();

// Daftar domain asal yang diizinkan (Whitelist)
const daftarDomainDiizinkan = [
    'http://localhost:3000',
    'http://localhost:3001'
];

const opsiCors = {
    origin: function (origin, callback) {
        // Jika request datang dari domain yang terdaftar di whitelist, loloskan
        // (!origin digunakan untuk meloloskan request tools seperti Postman yang tidak memiliki header origin)
        if (!origin || daftarDomainDiizinkan.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Akses Ditolak: Domain asal Anda tidak terdaftar di sistem CORS PMI!'));
        }
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(opsiCors));

app.get('/api/data-publik', (req, res) => {
    res.json({ data: "Ini adalah data stok darah publik." });
});

// Penanganan error CORS kustom agar tidak mematikan server
app.use((err, req, res, next) => {
    if (err.message.includes('CORS')) {
        res.status(403).json({ sukses: false, pesan: err.message });
    } else {
        next(err);
    }
});

app.listen(8080, () => {
    console.log("Server Multi-Origin CORS berjalan di port 8080");
});
```
*Mengapa error CORS hanya muncul di browser dan tidak di Postman?:* Same-Origin Policy adalah fitur keamanan internal yang dimiliki oleh **browser internet** (seperti Chrome, Safari, dan Edge) untuk melindungi pengguna dari serangan pembajakan sesi (CSRF). Postman/Insomnia bukan browser internet, sehingga mereka mengabaikan aturan CORS dan bisa menarik data dengan bebas.
*Apa itu Preflight Request (OPTIONS)?:* Sebelum browser mengirimkan request asli (seperti `POST` atau `DELETE`), browser akan mengirimkan request uji coba kecil dengan method `OPTIONS` ke server untuk bertanya: *"Apakah Anda mengizinkan domain saya mengirim data?"*. Jika server membalas ya (sukses CORS), barulah browser mengirimkan request data asli. Pustaka `cors` di Express secara otomatis menangani request OPTIONS ini secara teratur di balik layar.
