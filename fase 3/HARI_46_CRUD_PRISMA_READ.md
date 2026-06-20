# Hari 46: Operasi CRUD Prisma - Create & Read
## Menyimpan Pendaftaran Relawan Baru & Membaca Daftar Riwayat Donor

Selamat datang di Hari 46! Hari ini kita akan mempelajari cara melakukan operasi **Create** (membuat data baru) dan **Read** (membaca data) dari database menggunakan **Prisma Client** di Node.js.

---

## 1. Apa itu Prisma Client?

### 💡 Analogi Dunia Nyata: "Mesin Kasir Otomatis"
Bayangkan Anda adalah kasir di minimarket PMI.
* **Tanpa Prisma Client (Manual)**: Anda harus lari ke gudang belakang, membongkar tumpukan kotak, mencari data, lalu menulis laporan di kertas kosong.
* **Dengan Prisma Client (Otomatis)**: Anda memiliki mesin komputer kasir di meja depan. 
  * Untuk menyimpan barang baru, Anda cukup mengetik data di layar lalu menekan tombol **"Simpan"** (`prisma.namaTabel.create(...)`).
  * Untuk menampilkan seluruh daftar barang, Anda menekan tombol **"Tampilkan Semua"** (`prisma.namaTabel.findMany()`).
  Mesin kasir tersebut yang akan otomatis mengirimkan sinyal robot ke gudang belakang untuk mengatur semuanya secara kilat.

---

## 2. Menyalakan Prisma Client di Kode Javascript
Untuk menggunakan Prisma Client, kita wajib mengimpor dan membuat instansinya sekali di awal:

```javascript
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
```

---

## 3. Metode Utama Create & Read
1.  **`prisma.namaModel.create({ data: { ... } })`**: Menyimpan satu baris data baru ke database.
2.  **`prisma.namaModel.findMany()`**: Mengambil semua baris data dari tabel database.
3.  **`prisma.namaModel.findUnique({ where: { id: ... } })`**: Mengambil satu data spesifik berdasarkan Primary Key (ID).

---

## 4. Studi Kasus PMI: Pendaftaran Relawan Baru ke Database

Mari kita buat berkas controller asinkron yang bertugas mencatat relawan baru ke database PostgreSQL/MySQL, serta mengambil daftar relawan yang lolos screening donor.

### Kode Contoh Lengkap:

```javascript
// src/controllers/relawan.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// 1. READ: Mengambil semua relawan yang terdaftar
const ambilSemuaRelawan = async (req, res) => {
    try {
        // findMany() mengambil semua baris data di tabel volunteer
        const listRelawan = await prisma.volunteer.findMany({
            orderBy: {
                createdAt: 'desc' // Urutkan dari yang paling baru daftar
            }
        });

        res.json({
            sukses: true,
            jumlah: listRelawan.length,
            data: listRelawan
        });
    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

// 2. CREATE: Menyimpan data pendaftaran relawan baru
const daftarRelawanBaru = async (req, res) => {
    try {
        const { nama, golongan, totalDonasi } = req.body;

        // Validasi input minimalis
        if (!nama || !golongan) {
            return res.status(400).json({ sukses: false, pesan: "Nama dan Golongan Darah wajib diisi!" });
        }

        // Simpan ke database menggunakan .create()
        const relawanBaru = await prisma.volunteer.create({
            data: {
                nama: nama,
                golongan: golongan.toUpperCase(),
                totalDonasi: totalDonasi ? parseInt(totalDonasi) : 0,
                apakahLolosScreening: true // Nilai default
            }
        });

        res.json({
            sukses: true,
            pesan: "Relawan baru berhasil terdaftar di database!",
            data: relawanBaru
        });
    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

module.exports = {
    ambilSemuaRelawan,
    daftarRelawanBaru
};
```

---

## 5. Latihan Soal Mandiri
1. Sediakan rute GET `/api/relawan/:id` untuk mencari data relawan berdasarkan ID secara spesifik.
2. Buat fungsi controller bernama `ambilRelawanDetail` menggunakan metode **`prisma.volunteer.findUnique()`**.
3. Jika relawan dengan ID tersebut tidak ditemukan di database, kembalikan status `404` dengan pesan JSON: `"Pesan: Data relawan tidak ada di sistem UDD."`

---

## 6. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// Tambahan fungsi di src/controllers/relawan.controller.js
const ambilRelawanDetail = async (req, res) => {
    try {
        const idRelawan = req.params.id;

        // Mencari data unik berdasarkan ID
        const relawan = await prisma.volunteer.findUnique({
            where: {
                id: idRelawan
            }
        });

        // Jika data bernilai null (tidak ditemukan)
        if (!relawan) {
            return res.status(404).json({
                sukses: false,
                pesan: "Data relawan tidak ada di sistem UDD."
            });
        }

        res.json({
            sukses: true,
            data: relawan
        });
    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

module.exports = {
    ambilSemuaRelawan,
    daftarRelawanBaru,
    ambilRelawanDetail // Pastikan diekspor
};
```
*Mengapa await digunakan pada setiap perintah prisma?:* Komunikasi antara server Express dengan database membutuhkan waktu sepersekian detik (Asynchronous). Kita wajib memasang kata kunci `await` agar Express menanti hasil proses database selesai terlebih dahulu sebelum membalas respon JSON ke pengguna.
*Apa kegunaan select di Prisma? (Opsional):* Jika Anda tidak ingin memunculkan password atau data sensitif di layar, Anda bisa menambahkan property `select` di dalam query (contoh: `select: { nama: true, golongan: true }`) agar database hanya mengembalikan kolom yang dicentang `true` saja.
