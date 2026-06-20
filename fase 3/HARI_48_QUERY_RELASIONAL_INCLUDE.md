# Hari 48: Query Relasional & Include di Prisma
## Mengambil Data Detail UDD Cabang Sekaligus Beserta Daftar Stok di Dalamnya

Selamat datang di Hari 48! Hari ini kita akan mempelajari cara melakukan **Query Relasional** menggunakan kata kunci **`include`** di Prisma.

Dalam database relasional, data disimpan di tabel-tabel terpisah agar rapi. Namun saat menampilkan halaman web, pengguna ingin melihat data secara utuh (misalnya: ketika melihat profil wilayah PMI Pringsewu, kita ingin otomatis memunculkan list semua stok darah yang ada di lemari es cabang tersebut secara bersamaan).

---

## 1. Masalah Query Terpisah

### 💡 Analogi Dunia Nyata: "Membeli Paket Kombo Makanan"
Bayangkan Anda ingin makan ayam goreng lengkap dengan nasi dan es teh di kantin PMI.
* **Cara Repot (Tanpa Include)**: Anda pergi ke stan ayam untuk memesan ayam, lalu jalan kaki ke stan sebelah untuk memesan nasi, lalu pergi ke stan belakang untuk mengambil es teh. Anda harus melakukan 3 kali transaksi dan mondar-mandir lelah.
* **Cara Cepat (Dengan Include)**: Anda memesan **"Paket Hemat Kombo"** di kasir depan. Kasir langsung menyiapkan nampan berisi ayam, nasi, dan es teh sekaligus dalam sekali bayar.

Di database, jika kita tidak memakai `include`, kita terpaksa menulis 2 query terpisah (satu untuk memanggil tabel `Region`, satu lagi untuk memanggil tabel `BloodStock`). Ini memboroskan tenaga server. Dengan `include`, Prisma akan menyatukan data-data terhubung tersebut dalam satu kali tembakan ke database.

---

## 2. Cara Menggunakan `include` di Prisma
Untuk memanggil data dari tabel anak yang terhubung, kita cukup menyisipkan objek `include` bernilai `true` pada nama relasi skema di dalam query:

```javascript
const dataRegion = await prisma.region.findMany({
    include: {
        stocks: true // Panggil juga isi tabel anak 'stocks' yang terhubung!
    }
});
```

---

## 3. Studi Kasus PMI: Mengambil Detail Wilayah Lengkap dengan Persediaan Darah

Mari kita buat controller untuk mengambil data seluruh wilayah PMI Lampung lengkap dengan rincian isi stok kantong darah yang ada di masing-masing wilayah tersebut.

### Kode Contoh Lengkap:

```javascript
// src/controllers/region.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Mengambil seluruh cabang PMI beserta stok darah di dalamnya
const dapatkanCabangDanStok = async (req, res) => {
    try {
        const listCabang = await prisma.region.findMany({
            // include bertugas menarik data relasi
            include: {
                stocks: {
                    select: {
                        id: true,
                        golonganDarah: true,
                        jumlah: true,
                        suhuKulkas: true
                        // Kita batasi kolom stok yang ditarik demi efisiensi RAM
                    }
                }
            }
        });

        res.json({
            sukses: true,
            totalCabang: listCabang.length,
            data: listCabang
        });

    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

module.exports = {
    dapatkanCabangDanStok
};
```

### Hasil JSON yang Diterima Frontend (Sangat Rapi & Terkombinasi):
```json
{
  "sukses": true,
  "totalCabang": 1,
  "data": [
    {
      "id": "REG-1122-33",
      "namaCabang": "PMI Pringsewu",
      "kota": "Pringsewu",
      "stocks": [
        {
          "id": "STOK-01",
          "golonganDarah": "O",
          "jumlah": 42,
          "suhuKulkas": 4.1
        },
        {
          "id": "STOK-02",
          "golonganDarah": "A",
          "jumlah": 12,
          "suhuKulkas": 3.9
        }
      ]
    }
  ]
}
```

---

## 4. Latihan Soal Mandiri
1. Diberikan skema model relasi `User` dengan `Profile` (One-to-One).
2. Buatlah fungsi controller bernama `ambilUserLengkap` yang mencari satu data User berdasarkan `id` (menggunakan `findUnique`).
3. Gunakan kata kunci **`include`** untuk mengikutkan data `Profile` (namaLengkap, nomorHP) milik User tersebut dalam respons JSON.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// src/controllers/user.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ambilUserLengkap = async (req, res) => {
    try {
        const idUser = req.params.id;

        const dataUser = await prisma.user.findUnique({
            where: {
                id: idUser
            },
            // Menarik data relasi profil
            include: {
                profile: true // Memanggil model profile yang terhubung
            }
        });

        if (!dataUser) {
            return res.status(404).json({ sukses: false, pesan: "User tidak ditemukan!" });
        }

        res.json({
            sukses: true,
            data: dataUser
        });
    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

module.exports = { ambilUserLengkap };
```
*Mengapa include menggunakan nama variabel huruf kecil (seperti 'profile' atau 'stocks')?:* Nama relasi di dalam objek `include` harus merujuk persis ke nama variabel relasi yang Anda tulis di dalam file `schema.prisma`, bukan nama tabel database fisiknya yang berawalan huruf kapital.
*Bagaimana jika kita hanya ingin menarik relasi yang memenuhi syarat tertentu?:* Prisma sangat fleksibel. Di dalam `include`, Anda bisa menambahkan parameter filter seperti `where` (contoh: `stocks: { where: { jumlah: { gt: 10 } } }` untuk hanya menarik stok darah yang jumlahnya di atas 10 kantong saja).
