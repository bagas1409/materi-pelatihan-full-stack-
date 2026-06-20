# Hari 54: Validasi Skema Payload dengan Zod
## Mencegah Data Cacat & Karakter Aneh Masuk ke Database PMI

Selamat datang di Hari 54! Hari ini kita mempelajari cara melakukan **Validasi Input** di backend menggunakan pustaka populer **Zod**.

Selama ini, kita mengandalkan validasi manual seperti `if (!nama)` di controller. Taktik ini sangat melelahkan dan membuat kode berantakan jika data yang divalidasi ada 10 kolom (harus mengecek apakah email valid, apakah password cukup panjang, apakah jumlah stok tidak minus, dll). Zod menyediakan cara mendeklarasikan "cetakan validasi" (schema) yang rapi.

---

## 1. Apa itu Zod?

### 💡 Analogi Dunia Nyata: "Mesin Sortir Koin Otomatis"
Bayangkan Anda memiliki mesin penyaring koin di kantor kasir PMI.
* Celengan koin dituang ke dalam mesin.
* Mesin memiliki lubang cetakan bulat berukuran diameter pas: `2.0 cm` untuk koin 500 rupiah.
  * Jika koin yang masuk berdiameter pas $\rightarrow$ Lolos masuk ke wadah tabungan.
  * Jika ada orang memasukkan koin mainan plastik penyok, tutup botol logam, atau sampah kertas $\rightarrow$ Mesin menolak otomatis dan melontarkannya keluar ke wadah reject.

Zod adalah mesin cetakan koin otomatis tersebut. Kita menentukan syarat data (tipe, panjang teks, nilai minimal) dalam bentuk **Zod Schema**. Jika data yang dikirim client melanggar salah satu syarat, Zod langsung melempar daftar error yang rapi dan detail tanpa mengganggu database.

---

## 2. Langkah Setup Zod

Instal pustaka Zod di terminal backend Anda:
```bash
npm install zod
```

---

## 3. Studi Kasus PMI: Validasi Skema Form Registrasi Petugas & Donor Baru

Kita ingin memvalidasi kiriman data registrasi petugas baru. Syaratnya:
1.  `email`: Harus berformat email valid (ada `@` dan `.com`), tidak boleh teks acak.
2.  `password`: Harus berupa string dengan panjang minimal `6` karakter.
3.  `namaPetugas`: Harus berupa string dengan panjang minimal `3` karakter.

### Kode Contoh Lengkap:

```javascript
// src/validators/auth.validator.js
const { z } = require('zod');

// 1. Buat cetakan skema validasi Zod
const skemaRegistrasi = z.object({
    email: z
        .string({ required_error: "Email wajib diisi!" })
        .email({ message: "Format alamat email tidak valid!" }),
    
    password: z
        .string({ required_error: "Password wajib diisi!" })
        .min(6, { message: "Password minimal harus berisi 6 karakter!" }),
    
    namaPetugas: z
        .string()
        .min(3, { message: "Nama petugas minimal harus berisi 3 karakter!" })
        .optional() // Boleh tidak diisi
});

// 2. Middleware Validasi untuk menyaring request body
const validasiRegistrasi = (req, res, next) => {
    try {
        // Cocokkan data req.body dengan cetakan skema
        skemaRegistrasi.parse(req.body);
        
        // Jika lolos, lanjut ke controller registrasi
        next();
    } catch (error) {
        // Jika gagal, Zod melempar error berisi array detail kesalahan
        // Kita petakan agar format error lebih ramah dibaca frontend
        const detailError = error.errors.map(err => ({
            kolom: err.path[0],
            pesan: err.message
        }));

        res.status(400).json({
            sukses: false,
            kategori: "VALIDASI_GAGAL",
            errors: detailError
        });
    }
};

module.exports = {
    validasiRegistrasi
};
```

### Cara Memasang di Rute Registrasi:
```javascript
// src/routes/auth.route.js
const express = require('express');
const router = express.Router();
const { validasiRegistrasi } = require('../validators/auth.validator');
const { daftarkanPetugasBaru } = require('../controllers/auth.controller');

// Validasi dijalankan SEBELUM data diserahkan ke koki daftarkanPetugasBaru
router.post('/register', validasiRegistrasi, daftarkanPetugasBaru);

module.exports = router;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah validator bernama `validasiInputStok` di file `src/validators/stok.validator.js` menggunakan Zod.
2. Definisikan skema validasi untuk pengisian stok baru dengan syarat:
   * `golonganDarah`: Harus string, hanya boleh bernilai salah satu dari `"A"`, `"B"`, `"AB"`, atau `"O"`. (Petunjuk: gunakan `z.enum(["A", "B", "AB", "O"])`).
   * `jumlah`: Harus tipe data angka (number), bernilai positif, dan minimal bernilai `1`. (Petunjuk: gunakan `z.number().min(1)`).
3. Buat middleware validasinya dan tunjukkan cara memasangnya di rute tambah stok.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode validator solusi yang benar:

```javascript
// src/validators/stok.validator.js
const { z } = require('zod');

const skemaStok = z.object({
    golonganDarah: z.enum(["A", "B", "AB", "O"], {
        errorMap: () => ({ message: "Golongan darah hanya boleh berupa huruf kapital A, B, AB, atau O!" })
    }),
    jumlah: z
        .number({ required_error: "Jumlah stok wajib diisi!" })
        .int({ message: "Jumlah stok harus berupa angka bulat!" })
        .min(1, { message: "Jumlah stok minimal yang dimasukkan harus 1 kantong!" })
});

const validasiInputStok = (req, res, next) => {
    try {
        // Konversi type input agar aman jika client mengirimkan string numeric
        if (req.body.jumlah) req.body.jumlah = Number(req.body.jumlah);
        
        skemaStok.parse(req.body);
        next();
    } catch (error) {
        const errorList = error.errors.map(err => ({
            kolom: err.path[0],
            pesan: err.message
        }));
        
        res.status(400).json({
            sukses: false,
            errors: errorList
        });
    }
};

module.exports = { validasiInputStok };
```
*Mengapa z.enum() sangat berguna?:* Ini adalah cara terbaik menyaring input iseng dari hacker yang mencoba mengirim teks golongan darah aneh (misal: `"X"` atau `"O-Negatif"`) yang bisa merusak konsistensi query database kita.
*Mengapa konversi Number() dipasang di depan parse?:* Di protokol HTTP, kadang data angka dari input form HTML terkirim sebagai string (misal `"15"` bukan `15`). Melakukan konversi `Number(req.body.jumlah)` di depan mencegah Zod menolak input angka sah yang terbungkus format string tersebut.
