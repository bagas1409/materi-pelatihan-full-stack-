# Hari 45.1: Optimasi Database - Konsep Database Indexing
## Mempercepat Pencarian Data Relawan dari 5 Detik Menjadi 2 Milidetik

Selamat datang di Hari 45.1! Ini adalah materi tambahan penting untuk menguasai performa arsitektur database skala besar.

Setelah Anda menjalankan perintah migrasi database di Hari 45, tabel database Anda siap menampung data. Namun, ada satu masalah laten: *Jika data relawan donor darah di Lampung membengkak dari 100 orang menjadi 1.000.000 (Satu Juta) data relawan, proses pencarian nama Budi Santoso akan berjalan sangat lambat dan membuat server database Anda bekerja ekstra keras.* Kita akan mempelajari teknik penyelamat performa bernama **Database Indexing** (Pengindeksan Database).

---

## 1. Masalah Tanpa Index: Full Table Scan

### 💡 Analogi Dunia Nyata: "Mencari Kata di Buku Kamus Tanpa Indeks Alfabet"
Bayangkan Anda memegang buku kamus bahasa Lampung tebal berisi 1.000 halaman tanpa urutan huruf abjad dan tanpa daftar isi.
*   **Tanpa Index (Full Table Scan)**: Untuk mencari arti kata *"Lapah"*, Anda terpaksa membuka lembar buku satu per satu mulai dari halaman 1, halaman 2, terus hingga halaman 1.000. Jika kata tersebut berada di halaman 990, Anda butuh waktu 15 menit membalik kertas. (Sangat lambat).
*   **Dengan Index (Daftar Isi / Indeks Abjad Samping)**: Anda melihat pinggiran kertas bertuliskan huruf **L**. Anda langsung memotong halaman dan melompat ke bagian berhuruf L dalam 1 detik.

Di database, index membuat sistem operasi database membangun daftar indeks pointer cepat menggunakan struktur pohon data **B-Tree** (Balanced Tree) di memori RAM server.

---

## 2. Cara Kerja Indexing
Tanpa indeks, SQL query berikut memaksa server menyisir satu juta baris harddisk satu per satu:
```sql
SELECT * FROM "User" WHERE "email" = 'budi@gmail.com';
```
Setelah kolom `email` diberi indeks, database langsung mencocokkan hash pointer di RAM, lalu melompat ke baris harddisk yang tepat dalam hitungan mikrodetik.

---

## 3. Studi Kasus Prisma: Memasang Index pada Skema Database

Buka berkas `schema.prisma` Anda. Kita ingin mempercepat pencarian data relawan berdasarkan alamat **email** dan **golonganDarah** karena kedua kolom ini paling sering dipanggil di filter filter pencarian.

Gunakan kata kunci **`@@index`** (untuk tabel) atau **`@unique`** (otomatis membuat index unik).

```prisma
// prisma/schema.prisma

model User {
  id            String   @id @default(uuid())
  nama          String
  email         String   @unique // @unique otomatis membuat indeks pencarian unik di database
  golonganDarah String
  createdAt     DateTime @default(now())

  // Membuat indeks pencarian cepat gabungan untuk filter pencarian admin
  @@index([golonganDarah])
}
```

Setelah menambahkan baris `@@index([golonganDarah])`, jalankan perintah migrasi ulang di terminal komputer Anda agar database membuat tabel indeks fisiknya:
```bash
npx prisma migrate dev --name tambah_indeks_golongan
```

---

## 4. Efek Samping Indexing (Kapan Jangan Memakai Index?)
Jika indeks membuat pencarian sangat cepat, *mengapa kita tidak memasang indeks di seluruh kolom tabel saja?*
Ada harga yang harus dibayar:
1.  **Memperlambat Operasi Tulis (Write/Insert/Update)**: Setiap kali Anda menambahkan relawan baru (`POST /api/register`), database harus menulis data ke tabel utama, **serta memperbarui susunan pohon indeks** di tabel indeks. Jika semua kolom diberi indeks, proses insert data akan menjadi sangat lemot.
2.  **Memakan Kapasitas Memori RAM**: Tabel indeks disimpan di RAM server agar cepat dibaca. Semakin banyak indeks, semakin boros memori server Anda.

---

## 5. Latihan Soal Mandiri
1. Berdasarkan penjelasan di atas, sebutkan kolom-kolom pada aplikasi DonorKu PMI yang **sangat direkomendasikan** untuk dipasang indeks.
2. Sebutkan kolom-kolom yang **dilarang/tidak direkomendasikan** untuk dipasang indeks beserta alasannya.

---

## 6. Kunci Jawaban Soal & Penjelasan

### Jawaban 1: Kolom yang Wajib Dipasang Indeks:
*   **Kolom Pencarian Utama / Filter**: Kolom `email`, `golonganDarah`, atau `nik` (Nomor Induk Kependudukan) karena admin dan aplikasi mobile sering memanggil data relawan menggunakan kolom-kolom identitas ini di klausa `WHERE`.
*   **Foreign Key (Kolom Relasi)**: Kolom penghubung relasi seperti `regionId` di tabel User, karena database sering menggabungkan tabel (`JOIN` / `include`) saat memuat data.

### Jawaban 2: Kolom yang Dilarang Dipasang Indeks:
*   **Kolom dengan Kardinalitas Rendah**: Kolom `jenisKelamin` (yang isinya hanya Laki-laki / Perempuan). Indeks tidak berguna jika pilihan datanya sangat sedikit karena database tetap harus menyisir 50% isi tabel.
*   **Kolom yang Sering Berubah Nilainya**: Kolom `jumlah` stok darah yang angkanya berubah naik turun setiap menit, karena database akan terus-menerus membuang tenaga memperbarui pohon indeks B-Tree setiap kali transaksi terjadi.
*   **Kolom Teks Panjang**: Kolom `alamat` atau `catatanMedis` yang berisi teks panjang, karena ukuran indeks akan terlalu gemuk dan menghabiskan sisa memori RAM server.
