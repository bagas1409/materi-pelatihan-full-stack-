# Hari 49: Database Seeding dengan Prisma Client
## Mengisi Database Kosong dengan Data Dummy Awal Wilayah PMI Lampung Secara Otomatis

Selamat datang di Hari 49! Hari ini kita akan mempelajari tentang **Database Seeding (Penyemaian Benih Data)**.

Ketika kita atau tim programmer lain baru saja selesai menginstal dan memigrasikan database di laptop baru, database tersebut dalam keadaan kosong mlompong. Sangat melelahkan jika kita harus mengetik manual satu per satu puluhan data wilayah PMI Lampung dan akun admin tester lewat form website hanya untuk melakukan uji coba program. Kita akan membuat script otomatis untuk menyemai benih data awal tersebut sekali klik.

---

## 1. Apa itu Database Seeding?

### 💡 Analogi Dunia Nyata: "Menyebar Benih Rumput Baru di Lapangan Bola"
Bayangkan Anda baru selesai meratakan tanah merah di lapangan bola (Migrasi Database Baru). Lapangan Anda bersih, tapi gundul cokelat tanpa rumput.
* **Cara Repot**: Anda menanam batang rumput satu per satu menggunakan tangan di area lapangan seluas 100 meter. (Butuh waktu berminggu-minggu).
* **Cara Instan (Seeding)**: Anda menyewa helikopter penyebar benih rumput otomatis. Dalam 5 detik, helikopter menyemburkan jutaan benih secara merata ke seluruh tanah merah. Lapangan Anda siap ditumbuhi rumput dalam waktu singkat.

Di Prisma, **Seeding** adalah berkas script JavaScript berisi instruksi pengisian baris data default (seperti data akun Admin Utama, daftar wilayah UDD PMI, dan daftar rumah sakit rekanan) yang akan disuntikkan secara serentak ke database saat pertama kali proyek disiapkan.

---

## 2. Cara Membuat Script Seed di Prisma

Kita akan membuat berkas bernama `seed.js` di dalam folder `prisma/` proyek kita.

### Langkah 1: Tulis Script Seed (`prisma/seed.js`)

```javascript
// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log("=== MEMULAI PROSES PENYEMAIAN BENIH DATA (SEEDING) ===");

    // 1. Bersihkan database lama agar tidak terjadi duplikasi ID (Clean Up)
    await prisma.bloodStock.deleteMany();
    await prisma.region.deleteMany();
    await prisma.user.deleteMany();

    console.log("Database dibersihkan. Memasukkan data baru...");

    // 2. Buat Data Wilayah Cabang (Region)
    const cabangPringsewu = await prisma.region.create({
        data: {
            namaCabang: "PMI Cabang Pringsewu",
            kota: "Pringsewu"
        }
    });

    const cabangMetro = await prisma.region.create({
        data: {
            namaCabang: "PMI Cabang Metro",
            kota: "Metro"
        }
    });

    // 3. Buat Data Stok Awal yang terhubung ke Cabang Pringsewu
    await prisma.bloodStock.createMany({
        data: [
            { golonganDarah: "O", jumlah: 150, suhuKulkas: 4.2, regionId: cabangPringsewu.id },
            { golonganDarah: "A", jumlah: 80, suhuKulkas: 3.8, regionId: cabangPringsewu.id },
            { golonganDarah: "B", jumlah: 25, suhuKulkas: 4.0, regionId: cabangPringsewu.id }
        ]
    });

    // 4. Buat Akun Admin Penguji Default
    await prisma.user.create({
        data: {
            email: "admin@donorku.id",
            password: "supersecurepassword123", // Besok kita enkripsi ini
            role: "ADMIN_PMI"
        }
    });

    console.log("=== SEEDING SELESAI: DATABASE SIAP DIGUNAKAN ===");
}

main()
    .catch((e) => {
        console.error("Terjadi error saat seeding:", e);
        process.exit(1);
    })
    .finally(async () => {
        // Putuskan koneksi database setelah selesai agar memori bersih
        await prisma.$disconnect();
    });
```

---

## 3. Menghubungkan Script Seed ke `package.json`

Agar perintah seeding bisa dijalankan otomatis oleh Prisma, buka berkas `package.json` di root folder proyek Anda, lalu tambahkan baris konfigurasi berikut di bagian bawah:

```json
"prisma": {
  "seed": "node prisma/seed.js"
}
```

### Cara Menjalankan Seeding:
Ketik di terminal Anda:
```bash
npx prisma db seed
```
Seketika, database kosong Anda akan langsung terisi dengan 2 wilayah PMI Cabang, 3 stok golongan darah, dan 1 akun admin default! Buka `npx prisma studio` untuk mengecek hasilnya.

---

## 4. Latihan Soal Mandiri
1. Modifikasi berkas `prisma/seed.js` yang sudah dibuat.
2. Tambahkan data penyemaian baru untuk model `Volunteer` (Relawan) sebanyak 2 orang relawan dummy:
   * Relawan 1: Nama `"Budi Santoso"`, Golongan `"O"`, totalDonasi `5`.
   * Relawan 2: Nama `"Siti Rahayu"`, Golongan `"A"`, totalDonasi `12`.
3. Jalankan kembali perintah `npx prisma db seed` untuk menyuntikkan data tersebut ke database.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah modifikasi baris kode solusi yang benar di dalam fungsi `main()` berkas `seed.js`:

```javascript
// Tambahan di dalam fungsi main() prisma/seed.js

// Membersihkan tabel volunteer sebelum mengisi agar tidak bentrok ID
await prisma.volunteer.deleteMany();

// Mengisi data relawan dummy menggunakan createMany (pengisian massal)
await prisma.volunteer.createMany({
    data: [
        { nama: "Budi Santoso", golongan: "O", totalDonasi: 5, apakahLolosScreening: true },
        { nama: "Siti Rahayu", golongan: "A", totalDonasi: 12, apakahLolosScreening: true }
    ]
});

console.log("Data relawan dummy berhasil disuntikkan.");
```
*Mengapa deleteMany() diletakkan di bagian paling atas script seed?:* Untuk memastikan bahwa setiap kali kita menjalankan perintah `npx prisma db seed` berulang-ulang, database dibersihkan terlebih dahulu. Tanpa perintah pembersihan tersebut, database akan mengalami error bentrok ID unik (Unique Constraint Error) karena mendeteksi data admin tester dengan email yang sama mencoba dimasukkan berkali-kali.
*Apa beda create dengan createMany?:* Fungsi `create` hanya menerima satu objek data tunggal. Fungsi `createMany` menerima satu array berisi kumpulan banyak objek data secara sekaligus, sehingga proses transfer data ke server database menjadi jauh lebih hemat waktu dan bandwith jaringan.
