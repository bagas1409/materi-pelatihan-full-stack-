# Hari 53: Otorisasi Berbasis Peran (Role-Based Access Control / RBAC)
## Membatasi Akses Menu Pengisian Stok Darah Hanya untuk Akun ADMIN_PMI

Selamat datang di Hari 53! Kemarin kita sudah berhasil membuat "pemeriksaan gelang" (Auth Guard) untuk memastikan hanya orang yang login yang boleh masuk.

Namun, di dunia nyata, hak akses orang yang login itu berbeda-beda.
*   **Petugas Admin Utama (ADMIN_PMI)**: Boleh mengisi stok darah, menyetujui CITO, dan mengedit data wilayah.
*   **Rumah Sakit Rekanan (RS_SWASTA)**: Hanya boleh melihat stok dan mengajukan permohonan CITO. Mereka **dilarang keras** mengedit atau menambah stok di database sesuka hati.

Hari ini kita akan membuat **Middleware Otorisasi Peran (Role-Based Access Control / RBAC)** untuk menegakkan aturan tersebut.

---

## 1. Perbedaan Autentikasi vs Otorisasi

### 💡 Analogi Dunia Nyata: "Gedung Kantor UDD PMI Lampung"
*   **Autentikasi (Who you are)**: Petugas satpam di gerbang utama memeriksa kartu nama Anda. Jika terdaftar, Anda boleh masuk ke area gedung utama. (Ini seperti **Auth Guard** token JWT).
*   **Otorisasi (What you can do)**: Anda berjalan di koridor dan ingin masuk ke **"Kamar Refrigerator Plasma Utama"**. Di depan pintu kulkas ada satpam kedua. Meskipun Anda memiliki ID Card PMI Lampung, satpam memeriksa label jabatan Anda:
    *   Jika jabatan Anda adalah **"Dokter Kepala / Admin Logistik"** $\rightarrow$ Anda diizinkan masuk kulkas.
    *   Jika jabatan Anda adalah **"Kurir Luar / Tamu RS"** $\rightarrow$ Satpam menahan Anda: *"Maaf, hanya jajaran Admin Logistik yang boleh masuk ruangan steril ini!"* (Ini adalah **Otorisasi Role**).

---

## 2. Cara Kerja Middleware Otorisasi di Express
Karena di Hari 52 kita sudah menyisipkan data user ke objek `req.user` melalui `authGuard`, kita tinggal mencocokkan apakah `req.user.role` yang sedang login cocok dengan daftar role yang diizinkan untuk rute tersebut.

```javascript
const izinkanRole = (...daftarRoleYangBolehMasuk) => {
    return (req, res, next) => {
        // Cek apakah role user saat ini ada di dalam daftar role yang boleh masuk
        if (!daftarRoleYangBolehMasuk.includes(req.user.role)) {
            return res.status(403).json({
                sukses: false,
                pesan: "Akses Ditolak: Peran (Role) Anda tidak memiliki wewenang untuk aksi ini!"
            });
        }
        next();
    };
};
```
*Perbedaan HTTP Status 401 vs 403:*
*   **401 Unauthorized**: Server tidak tahu Anda siapa (belum login / token salah).
*   **403 Forbidden**: Server tahu Anda siapa, tapi Anda tidak punya wewenang masuk ke rute ini.

---

## 3. Studi Kasus PMI: Mengamankan Rute Manipulasi Stok Darah

### Kode Contoh Lengkap:

```javascript
// src/middleware/roleGuard.js

const roleGuard = (...rolesDiizinkan) => {
    return (req, res, next) => {
        // 1. Pastikan data user sudah terisi dari authGuard sebelumnya
        if (!req.user) {
            return res.status(401).json({
                sukses: false,
                pesan: "Autentikasi gagal. Silakan login terlebih dahulu."
            });
        }

        // 2. Cek wewenang role
        if (!rolesDiizinkan.includes(req.user.role)) {
            return res.status(403).json({
                sukses: false,
                pesan: `Akses Ditolak: Peran '${req.user.role}' tidak diizinkan mengakses menu ini!`
            });
        }

        // 3. Wewenang cocok, silakan masuk
        next();
    };
};

module.exports = roleGuard;
```

### Cara Memasang Kombinasi Auth Guard & Role Guard di Rute Express:

```javascript
// src/routes/stok.route.js
const express = require('express');
const router = express.Router();
const authGuard = require('../middleware/authGuard');
const roleGuard = require('../middleware/roleGuard');
const stokController = require('../controllers/stok.controller');

// 1. Rute melihat stok: Bisa diakses oleh siapapun yang sudah login (ADMIN_PMI maupun RS_SWASTA)
router.get('/stok', authGuard, stokController.dapatkanSemuaStok);

// 2. Rute menambah stok baru: HANYA BOLEH diakses oleh ADMIN_PMI
// Urutan penulisan middleware: authGuard dulu (identifikasi), baru roleGuard (cek wewenang)
router.post('/stok', authGuard, roleGuard('ADMIN_PMI'), stokController.tambahStokBaru);

module.exports = router;
```

---

## 4. Latihan Soal Mandiri
1. Anda ditugaskan mengamankan rute pengajuan CITO: **`POST /api/permintaan/cito`**.
2. Rute ini hanya boleh diakses oleh akun yang memiliki peran **`RS_SWASTA`**. (ADMIN_PMI tidak perlu mengajukan CITO karena mereka yang menyetujui).
3. Tulis konfigurasi pemanggilan middleware `authGuard` dan `roleGuard` yang pas untuk rute tersebut agar aman.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode rute solusi yang benar:

```javascript
// src/routes/permintaan.route.js
const express = require('express');
const router = express.Router();
const authGuard = require('../middleware/authGuard');
const roleGuard = require('../middleware/roleGuard');

// Controller tiruan pengajuan CITO
const ajukanCitoController = (req, res) => {
    res.json({
        sukses: true,
        pesan: "Pengajuan CITO berhasil masuk ke sistem UDD PMI."
    });
};

// Pasang pelindung rute spesifik untuk RS_SWASTA saja
router.post(
    '/permintaan/cito', 
    authGuard, 
    roleGuard('RS_SWASTA'), 
    ajukanCitoController
);

module.exports = router;
```
*Mengapa authGuard dipasang sebelum roleGuard?:* Karena `roleGuard` membutuhkan data `req.user.role` untuk melakukan pengecekan. Data `req.user` diisi oleh `authGuard` setelah dia berhasil memvalidasi token JWT. Jika `roleGuard` dipasang di depan, ia akan mendeteksi `req.user` bernilai `undefined` dan langsung melempar error status 401.
*Bagaimana jika suatu rute boleh diakses oleh lebih dari satu role?:* Cukup masukkan beberapa nama role ke dalam argumen pemanggilan: `roleGuard('ADMIN_PMI', 'ADMIN_DISTRIBUSI')`. Middleware akan meloloskan request asalkan role user yang login cocok dengan salah satu dari isi argumen tersebut.
