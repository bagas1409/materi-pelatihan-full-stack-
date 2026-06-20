# Hari 39: Middleware Express - Konsep & Implementasi
## Membuat Sistem Pengawas Akses Server (Logger & Logger Security)

Selamat datang di Hari 39! Hari ini kita akan mempelajari konsep **Middleware** di Express. 

Middleware adalah salah satu fitur paling sakti di Express yang bertindak sebagai "petugas keamanan / filter penyaring" sebelum sebuah request dari client diizinkan masuk ke rute data utama server.

---

## 1. Apa itu Middleware?

### 💡 Analogi Dunia Nyata: "Pos Satpam Gerbang Gudang PMI"
Bayangkan sebuah gudang penyimpanan darah PMI.
* Ada kurir datang membawa mobil box untuk mengambil darah.
* **Tanpa Satpam (Tanpa Middleware)**: Kurir bebas langsung masuk ke dalam kulkas, mengambil kantong darah sesuka hati, dan keluar tanpa ada yang memeriksa identitas atau mencatat jam kedatangan. (Sangat bahaya!).
* **Dengan Satpam (Dengan Middleware)**: 
  * Sebelum masuk pintu gudang, kurir dihentikan di pos gerbang oleh satpam (**Middleware 1**): satpam memeriksa kartu tanda pengenal dan mencatat nomor plat mobil di buku tamu (Logger).
  * Satpam kedua di pintu masuk kulkas (**Middleware 2**) memeriksa apakah suhu kulkas aman dan surat jalan CITO valid.
  * Jika semua satpam memberi izin (`next()`), kurir barulah dipersilakan masuk ke area kulkas utama (Route Utama).

Middleware adalah fungsi yang berjalan **di tengah-tengah** alur antara request masuk dan response dikirim.

---

## 2. Cara Kerja Fungsi Middleware di Express
Fungsi middleware memiliki 3 parameter utama: `req`, `res`, dan `next`.

```javascript
const satpamLogger = (req, res, next) => {
    console.log(`Ada yang mengakses alamat: ${req.url}`);
    
    // Wajib dipanggil agar request dilanjutkan ke satpam berikutnya atau ke rute utama
    next(); 
};
```
*Penting:* Jika Anda lupa memanggil fungsi `next()`, request dari browser client akan **menggantung selamanya (loading berputar terus)** karena tertahan di pos satpam tanpa kejelasan.

---

## 3. Studi Kasus PMI: Middleware Logger Akses & Validasi Token CITO

Kita akan membuat server Express yang memiliki:
1. **Logger Global**: Mencatat metode HTTP, jam akses, dan alamat URL yang dituju ke konsol log server secara otomatis.
2. **Validasi Kunci Keamanan**: Memastikan hanya Admin yang membawa kunci rahasia (`?token=pmi123` di URL) yang boleh melihat rute stok sensitif.

### Kode Contoh Lengkap:

```javascript
// server_middleware.js
const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

// === 1. MIDDLEWARE LOGGER GLOBAL (Satpam Pencatat Buku Tamu) ===
const loggerGlobal = (req, res, next) => {
    const waktuSekarang = new Date().toISOString();
    console.log(`[LOG] ${waktuSekarang} | Method: ${req.method} | URL: ${req.url}`);
    
    // Izinkan masuk ke langkah berikutnya
    next(); 
};

// Pasang middleware logger agar aktif di SEMUA rute akses
app.use(loggerGlobal);


// === 2. MIDDLEWARE PROTEKSI SPESIFIK (Satpam Pemeriksa Kunci Token) ===
const cekKunciKeamanan = (req, res, next) => {
    const tokenUser = req.query.token;

    if (tokenUser === "pmi123") {
        console.log("Satpam: Kunci cocok! Silakan masuk.");
        next(); // Kunci benar, lolos sensor!
    } else {
        console.log("Satpam: Penyusup terdeteksi! Kunci salah atau kosong.");
        // Kirim status 401 (Unauthorized / Tidak Diizinkan)
        res.status(401).json({ 
            sukses: false, 
            pesan: "Akses Ditolak: Anda tidak membawa token keamanan yang valid!" 
        });
    }
};


// === 3. ROUTE UTAMA ===

// Rute umum tanpa proteksi (siapapun bisa buka)
app.get('/api/tentang', (req, res) => {
    res.send("Sistem UDD PMI Lampung v1.0");
});

// Rute sensitif yang WAJIB melewati satpam cekKunciKeamanan terlebih dahulu
// Cara pasang: Masukkan nama fungsi middleware sebelum fungsi response utama
// Uji coba sukses: http://localhost:5000/api/gudang-sensitif?token=pmi123
// Uji coba gagal: http://localhost:5000/api/gudang-sensitif
app.get('/api/gudang-sensitif', cekKunciKeamanan, (req, res) => {
    res.json({
        pesan: "Selamat datang di gudang penyimpanan plasma darah steril.",
        stokPlasmaAB: 12
    });
});

app.listen(PORT, () => {
    console.log(`Server Middleware aktif di http://localhost:${PORT}`);
});
```

---

## 4. Latihan Soal Mandiri
1. Buatlah file server bernama `server_rs_secure.js`.
2. Buat middleware bernama `cekHeaderRumahSakit`.
3. Di dalam middleware tersebut, periksa apakah data di body (`req.body.namaRS`) dikirim. 
   * Jika ada `namaRS`, panggil `next()`.
   * Jika tidak ada `namaRS` di body, hentikan request dan kembalikan status `400` dengan pesan JSON: `"Error: Nama RS Pengirim tidak terdaftar di Body JSON!"`.
4. Terapkan middleware tersebut pada rute POST `/api/ajukan-cito`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// server_rs_secure.js
const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

// Middleware validasi nama RS di body
const cekHeaderRumahSakit = (req, res, next) => {
    const namaRumahSakit = req.body.namaRS;

    if (namaRumahSakit && namaRumahSakit.trim() !== "") {
        next(); // lolos
    } else {
        res.status(400).json({
            sukses: false,
            pesan: "Error: Nama RS Pengirim tidak terdaftar di Body JSON!"
        });
    }
};

// Terapkan middleware di rute POST
app.post('/api/ajukan-cito', cekHeaderRumahSakit, (req, res) => {
    res.json({
        sukses: true,
        pesan: `Permintaan CITO dari ${req.body.namaRS} berhasil dikirim.`
    });
});

app.listen(PORT, () => console.log("Server RS Secure aktif di port 5000"));
```
*Mengapa status 400 digunakan?:* Status `400` (Bad Request) adalah kode standar server untuk memberi tahu client bahwa data yang mereka kirim cacat, salah format, atau tidak lengkap, sehingga server menolak memprosesnya.
*Apa bedanya middleware global dengan middleware rute?:* Middleware global dipasang menggunakan `app.use(namaMiddleware)` dan akan menyaring semua rute tanpa terkecuali. Middleware rute dipasang manual di dalam parameter rute tertentu saja (seperti `cekHeaderRumahSakit` di atas) untuk melindungi halaman-halaman yang sensitif.
