# Hari 45: Prisma Migrations & Sinkronisasi DB
## Menerjemahkan Skema Model Menjadi Tabel SQL Nyata di Database

Selamat datang di Hari 45! Ini adalah hari terakhir di rangkaian modul backend awal kita hari ini. 

Kemarin kita sudah menulis model tabel di file `schema.prisma`. Namun, tabel-tabel tersebut baru berupa coretan resep di atas kertas. Database PostgreSQL/MySQL kita saat ini masih kosong mlompong. Hari ini kita akan menjalankan perintah **Migration (Migrasi)** untuk mencetak coretan resep tersebut menjadi semen-semen dinding tabel fisik yang nyata di database komputer kita.

---

## 1. Apa itu Database Migration?

### 💡 Analogi Dunia Nyata: "Cetak Biru Arsitek & Tukang Semen"
Bayangkan Anda ingin membangun kantor UDD PMI Lampung.
* **Coretan schema.prisma**: Adalah **Cetak Biru (Blueprint / Kertas Gambar)** yang dirancang oleh Arsitek di meja kerjanya. Anda tidak bisa berteduh di bawah kertas gambar tersebut.
* **Prisma Migration**: Adalah tindakan arsitek menyerahkan kertas gambar tersebut kepada **Tukang Bangunan (Mesin SQL)** untuk menyemen lantai, mendirikan tiang besi, dan menumpuk bata sesuai denah gambar secara otomatis.
* Hasilnya: Anda memiliki **Gedung Fisik Nyata (Database SQL)** yang siap dihuni.
* Setiap kali Anda merubah denah gambar (misal menambah sekat kamar), Anda melakukan migrasi ulang untuk menyemen bagian baru tersebut secara aman tanpa merusak struktur gedung lama yang sudah jadi.

---

## 2. Cara Menjalankan Perintah Migrasi Prisma

Sebelum mengetik perintah di bawah, pastikan database server Anda (PostgreSQL/MySQL) di XAMPP, pgAdmin, atau Docker sudah dinyalakan dan koneksi `.env` Anda sudah benar.

Buka terminal Anda dan jalankan perintah sakti ini:
```bash
npx prisma migrate dev --name inisialisasi_pmi_db
```

### Apa yang Terjadi di Balik Layar Saat Perintah Berjalan?
1. Prisma membaca file `schema.prisma` Anda.
2. Prisma menghubungi database server Anda, lalu mendirikan database baru bernama `db_donorku` jika belum ada.
3. Prisma menerjemahkan syntax model kita ke bahasa SQL dan membuat tabel `User`, `Region`, dan `BloodStock` di database.
4. Prisma membuat folder log riwayat migrasi di folder proyek Anda (`prisma/migrations/...`).
5. Prisma otomatis meng-generate library client JavaScript (`@prisma/client`) agar kita bisa langsung memanggil database lewat kode Express kita.

---

## 3. Studi Kasus PMI: Mengaudit Hasil Migrasi database

Setelah proses migrasi selesai, terminal Anda akan memunculkan tulisan sukses:
```
Your database is now in sync with your schema.
Generated Prisma Client to ./node_modules/@prisma/client ...
```

Untuk membuktikan bahwa tabel fisik sudah terbuat di database tanpa perlu membuka aplikasi pgAdmin/phpMyAdmin yang berat, Prisma menyediakan alat visual dashboard gratis bernama **Prisma Studio**.

Ketik di terminal Anda:
```bash
npx prisma studio
```
Prisma Studio akan otomatis membuka halaman web di browser Anda pada alamat `http://localhost:5555`. Di sana, Anda bisa melihat, mengetik, menambah, dan menghapus isi baris tabel `User`, `Region`, dan `BloodStock` secara visual dengan mudah seperti layaknya mengisi file Excel!

---

## 4. Latihan Soal Mandiri
1. Modifikasi file `schema.prisma` Anda dengan menambahkan kolom baru pada model `User` bernama `namaPetugas` bertipe data `String` dengan nilai default `"Petugas Baru"`.
2. Jalankan perintah migrasi Prisma dev yang baru di terminal Anda untuk memperbarui tabel database tersebut dengan nama migrasi `tambah_nama_petugas`.
3. Jalankan `npx prisma studio` untuk memastikan kolom baru `namaPetugas` sudah berhasil terbit di tabel `User`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah langkah solusi yang benar:

### Langkah 1: Modifikasi Model di `schema.prisma`
```prisma
model User {
  id          String   @id @default(uuid())
  email       String   @unique
  password    String
  role        String   @default("PETUGAS")
  namaPetugas String   @default("Petugas Baru") // Kolom baru ditambahkan
  createdAt   DateTime @default(now())
}
```

### Langkah 2: Jalankan Perintah Migrasi di Terminal
```bash
npx prisma migrate dev --name tambah_nama_petugas
```

### Penjelasan Hasil:
Prisma akan mendeteksi perbedaan antara database lama dengan model `schema.prisma` terbaru. Prisma membuat berkas SQL migrasi baru, menerapkan kolom `namaPetugas` ke tabel database yang sudah ada tanpa menghapus data user yang lama, kemudian me-regenerate Prisma Client agar variable `namaPetugas` bisa langsung dibaca oleh kode JavaScript di server Express kita.
*Mengapa nama migrasi menggunakan huruf kecil dan tanda garis bawah?:* Ini adalah standar penamaan file sistem untuk mencegah terjadinya masalah spasi karakter pada sistem operasi Windows/Linux saat berkas migrasi dicatat di folder riwayat proyek.
*Kapan npx prisma migrate dev dijalankan?:* Setiap kali Anda merubah, menambah, atau menghapus kolom atau model di dalam file `schema.prisma`. Jangan lupa jalankan perintah migrasi agar database Anda selalu sinkron dengan kode program Anda.
