# Hari 43: Setup Prisma ORM & Koneksi Database Relasional
## Menghubungkan Server Express ke Database PostgreSQL/MySQL via Prisma

Selamat datang di Hari 43! Hari ini kita akan mulai menginstal **Prisma ORM** di server Node.js kita. 

Di masa lalu, untuk berkomunikasi dengan database, programmer harus mengetik baris perintah bahasa SQL yang panjang, rumit, dan rawan salah ketik. Hari ini kita menggunakan alat canggih bernama ORM (Object-Relational Mapping) yang bertindak sebagai "penerjemah otomatis" antara dunia JavaScript dengan dunia database SQL.

---

## 1. Apa itu Prisma ORM?

### 💡 Analogi Dunia Nyata: "Penerjemah Bahasa saat Dinas Luar Negeri"
Bayangkan Anda adalah Gubernur Lampung yang sedang melakukan dinas kerja ke Tokyo, Jepang untuk membeli lemari pendingin suhu medis.
* Anda hanya bisa berbicara bahasa **Indonesia (JavaScript)**.
* Pemilik toko kulkas di Jepang hanya bisa berbicara bahasa **Jepang (Database SQL)**.
* **Solusi**: Anda menyewa jasa seorang **Penerjemah Profesional (Prisma ORM)**.
  * Ketika Anda berkata: *"Tolong ambilkan kulkas nomor 5"* (`prisma.refrigerator.findUnique()`), sang penerjemah langsung mengubah ucapan Anda ke bahasa Jepang: *"SELECT * FROM Refrigerator WHERE id = 5;"* ke arah pemilik toko.
  * Pemilik toko menyerahkan barangnya, penerjemah merapikan bungkus barangnya, dan menyerahkannya kembali kepada Anda dalam bentuk yang Anda pahami.

Prisma ORM membantu kita mengelola database langsung menggunakan objek JavaScript tanpa menulis kode SQL manual.

---

## 2. Langkah Instalasi & Inisialisasi Prisma

Ketik perintah-perintah berikut secara berurutan di terminal folder backend Anda:

### Langkah 1: Install Package Prisma
```bash
npm install @prisma/client
npm install prisma --save-dev
```

### Langkah 2: Inisialisasi Konfigurasi Prisma
```bash
npx prisma init
```
*Perintah ini otomatis membuat folder baru bernama `prisma` berisi file `schema.prisma`, serta berkas konfigurasi `.env` di root folder proyek Anda.*

---

## 3. Studi Kasus PMI: Mengonfigurasi File Koneksi `.env`

File `.env` digunakan untuk menyimpan **Connection String** (alamat URL rahasia menuju database server Anda).

Buka file `.env` yang baru terbuat di editor Anda, lalu sesuaikan isinya:

```env
# Alamat koneksi database PostgreSQL (atau MySQL) lokal Anda
# Format: postgresql://USER:PASSWORD@HOST:PORT/DATABASE_NAME
DATABASE_URL="postgresql://postgres:pmi12345@localhost:5432/db_donorku?schema=public"
```

Buka file `prisma/schema.prisma` Anda, pastikan tipe databasenya sesuai dengan target Anda:

```prisma
// prisma/schema.prisma

datasource db {
  provider = "postgresql" // Bisa diganti "mysql" atau "sqlite" jika menggunakan db lain
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

---

## 4. Latihan Soal Mandiri
1. Lakukan instalasi Prisma ORM pada folder proyek backend kosong baru.
2. Ubah file konfigurasi `.env` untuk menggunakan database bertipe **MySQL** (bukan PostgreSQL) dengan nama database `pmi_training`, user database `root`, dan password kosong (`""`).
3. Sesuaikan isi file `prisma/schema.prisma` pada bagian `datasource db` agar provider-nya menggunakan `mysql`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode konfigurasi solusi yang benar:

### Isi File `.env`:
```env
DATABASE_URL="mysql://root:@localhost:3306/pmi_training"
```

### Isi File `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "mysql" // Diubah menjadi mysql
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```
*Mengapa port database berbeda?:* Secara standar, database PostgreSQL berjalan di port `5432`, sedangkan database MySQL berjalan di port `3306`. Kita wajib menyesuaikan angka port ini pada URL koneksi database agar koneksi tidak mengalami kegagalan akses (Connection Refused).
*Apa fungsi file .env?:* Berkas `.env` (Environment Variables) adalah tempat aman menyimpan password database, kunci token JWT, dan data sensitif lainnya agar tidak ikut terunggah secara tidak sengaja ke hosting online atau repositori GitHub publik.
