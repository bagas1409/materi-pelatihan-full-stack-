# Hari 44: Menulis Skema Model Prisma (schema.prisma)
## Mendeklarasikan Struktur Tabel User, Cabang UDD, dan Stok Darah

Selamat datang di Hari 44! Hari ini kita akan menulis rancangan tabel database asli menggunakan syntax deklarasi Prisma di dalam file `schema.prisma`. 

Ini adalah fondasi tempat struktur database sesungguhnya dari aplikasi DonorKu dan Admin Panel PMI akan dibangun.

---

## 1. Menulis Tipe Data Model di Prisma

Di dalam file `schema.prisma`, kita mendesain tabel menggunakan kata kunci `model`. Prisma memiliki beberapa tipe data utama yang wajib Anda ketahui:
*   `String` $\rightarrow$ Teks (nama, email, alamat).
*   `Int` $\rightarrow$ Angka bulat (jumlah stok, umur).
*   `Float` $\rightarrow$ Angka desimal (suhu kulkas).
*   `Boolean` $\rightarrow$ Kebenaran (true/false).
*   `DateTime` $\rightarrow$ Waktu pencatatan.

### Atribut Pengendali Tambahan (Decorators):
*   `@id`: Menandai kolom ini sebagai **Primary Key (PK)**.
*   `@default(uuid())`: Mengisi kolom ID secara otomatis dengan kode unik acak panjang (UUID) agar tidak kembar.
*   `@unique`: Memaksa kolom ini tidak boleh berisi data duplikat (sangat cocok untuk email user agar tidak ada email kembar).

---

## 2. Studi Kasus PMI: Skema Relasi Cabang UDD dan Kulkas Darah

Mari kita rancang 2 tabel terhubung (One-to-Many):
1.  `model Region` (Kantor Cabang UDD PMI, misal: PMI Metro).
2.  `model BloodStock` (Stok golongan darah di dalam cabang tersebut).

### Kode Skema Lengkap:

Buka file `prisma/schema.prisma` Anda, lalu tambahkan baris kode berikut di bagian paling bawah:

```prisma
// prisma/schema.prisma

// 1. MODEL USER (Untuk login petugas)
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  role      String   @default("PETUGAS") // ADMIN_PMI atau RS_SWASTA
  createdAt DateTime @default(now())
}

// 2. MODEL CABANG KANTOR (Region)
model Region {
  id         String       @id @default(uuid())
  namaCabang String
  kota       String
  // Hubungan Relasi: Satu cabang bisa memiliki banyak kantong stok darah
  stocks     BloodStock[] 
}

// 3. MODEL PERSERDIAAN DARAH (BloodStock)
model BloodStock {
  id            String   @id @default(uuid())
  golonganDarah String   // A, B, AB, O
  jumlah        Int      @default(0)
  suhuKulkas    Float    @default(4.0)
  
  // Menghubungkan tabel ini ke tabel Region menggunakan Foreign Key
  regionId      String
  
  // Mendefinisikan Relasi: regionId merujuk ke id di dalam model Region
  region        Region   @relation(fields: [regionId], references: [id])
}
```

---

## 3. Cara Membaca Baris Relasi Prisma
Perhatikan baris ini di dalam `BloodStock`:
```prisma
regionId      String
region        Region   @relation(fields: [regionId], references: [id])
```
*   `regionId`: Kolom penampung kode string tempat kita menaruh ID Cabang.
*   `region`: Baris visual pembantu di Prisma. Artinya: *"Tolong hubungkan kolom `regionId` di tabel ini agar merujuk sejajar ke kolom `id` yang ada di model `Region`."*

---

## 4. Latihan Soal Mandiri
1. Tambahkan model baru di file `schema.prisma` bernama `Volunteer` (Relawan).
2. Tipe data yang dicatat:
   * `id`: Primary key string UUID.
   * `nama`: String.
   * `golongan`: String.
   * `totalDonasi`: Integer dengan nilai default `0` (`@default(0)`).
   * `apakahLolosScrening`: Boolean default `true`.
3. Tulis deklarasi model tersebut secara lengkap dan rapi.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode deklarasi solusi yang benar:

```prisma
// Tambahan Model di prisma/schema.prisma
model Volunteer {
  id                 String   @id @default(uuid())
  nama               String
  golongan           String
  totalDonasi        Int      @default(0)
  apakahLolosScreening Boolean  @default(true)
  createdAt          DateTime @default(now())
}
```
*Apa fungsi @default(now())?:* Menginstruksikan database agar otomatis mengisi waktu tanggal dan jam saat ini secara presisi pada kolom `createdAt` saat baris data baru ditambahkan ke database, tanpa perlu kita ketik manual dari frontend.
*Mengapa ID default(uuid()) digunakan dibanding default(autoincrement())?:* ID bertipe `autoincrement` (angka urut 1, 2, 3...) sangat mudah ditebak oleh peretas jika terekspos di URL. ID bertipe `uuid()` menghasilkan teks acak rumit sepanjang 36 karakter (misal: `123e4567-e89b-12d3-a456-426614174000`) yang aman, tidak bisa ditebak, dan menjamin tidak akan terjadi bentrok ID antar database cabang.
