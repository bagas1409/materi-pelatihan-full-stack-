# Hari 5: Pengenalan JavaScript - Variabel & Tipe Data
## Studi Kasus: Menyimpan Informasi Profil Unit Donor Darah (UDD) PMI Pringsewu

Selamat datang di Hari 5! Hari ini kita mulai masuk ke dunia pemrograman dengan JavaScript. Kita akan belajar cara menyimpan informasi di memori komputer dan mengenali jenis-jenis data.

---

## 1. Apa itu Variabel?
Variabel adalah wadah atau kotak penyimpanan data di memori komputer. Bayangkan Anda memiliki kotak kardus di kantor PMI, lalu Anda menempelkan label **"Nama Instansi"** pada kotak tersebut dan memasukkan kertas bertuliskan **"PMI Pringsewu"** ke dalamnya.

Di JavaScript modern, kita menggunakan dua kata kunci utama untuk membuat variabel:
1. **`const` (Constant/Konstan)**: Digunakan untuk data yang **TIDAK AKAN BERUBAH** setelah diisi. Jika dipaksa diubah, program akan error.
2. **`let`**: Digunakan untuk data yang **BISA BERUBAH** nilainya sewaktu-waktu (misalnya: jumlah stok darah yang terus naik/turun).

*Catatan: Hindari menggunakan kata kunci lama `var` karena memiliki sifat yang membingungkan bagi pemula.*

---

## 2. Mengenal Tipe Data Dasar
Komputer perlu tahu jenis data apa yang kita simpan agar tidak salah memprosesnya. Berikut adalah tipe data paling penting:
* **String (Teks)**: Ditulis di dalam tanda kutip `"..."` atau `'...'`. Contoh: `"Budi Santoso"`.
* **Number (Angka)**: Ditulis tanpa tanda kutip. Contoh: `25` atau `4.2` (gunakan titik untuk desimal, bukan koma).
* **Boolean (Logika)**: Hanya memiliki dua nilai: `true` (benar) atau `false` (salah). Biasanya untuk status/kondisi.

---

## 3. Studi Kasus PMI: Menyimpan Profil UDD
Mari kita buat program JavaScript sederhana untuk menyimpan data profil Markas UDD PMI Pringsewu.

### Kode Contoh:
```javascript
// 1. Data konstan (tidak berubah)
const namaUDD = "PMI Kabupaten Pringsewu";
const kodeLokasi = "UDD-PSW-01";

// 2. Data dinamis (bisa berubah)
let totalStokKantong = 150;
let suhuKulkasDarah = 4.2; // Suhu dalam Celsius
let isOperasional = true;  // Apakah hari ini buka?

// 3. Menampilkan ke console/layar untuk verifikasi
console.log("=== PROFIL UDD PMI ===");
console.log("Nama UDD:", namaUDD);
console.log("Kode Lokasi:", kodeLokasi);
console.log("Total Stok:", totalStokKantong, "Kantong");
console.log("Suhu Lemari Pendingin:", suhuKulkasDarah, "°C");
console.log("Status Operasional Buka?:", isOperasional);

// 4. Contoh mengubah data let
totalStokKantong = 155; // Stok bertambah karena ada donor baru
suhuKulkasDarah = 4.0;    // Suhu turun sedikit

console.log("\n=== UPDATE DATA ===");
console.log("Stok Terbaru:", totalStokKantong, "Kantong");
console.log("Suhu Terbaru:", suhuKulkasDarah, "°C");
```

---

## 4. Latihan Soal
1. Buatlah variabel konstan (`const`) untuk menyimpan nama Anda sebagai petugas input data bernama `namaPetugas`.
2. Buatlah variabel dinamis (`let`) bernama `stokGolonganO` dengan nilai awal `15`.
3. Buatlah variabel boolean bernama `apakahKritis` dengan nilai awal `false`.
4. Ubah nilai `stokGolonganO` menjadi `10` karena disalurkan ke rumah sakit swasta.
5. Ubah nilai `apakahKritis` menjadi `true`.
6. Tampilkan seluruh variabel tersebut menggunakan `console.log`.

---

## 5. Kunci Jawaban Soal
Berikut adalah kode solusi yang benar. Coba ketik secara mandiri sebelum melihat jawaban!

```javascript
const namaPetugas = "Andi Wijaya";
let stokGolonganO = 15;
let apakahKritis = false;

// Melakukan perubahan data let
stokGolonganO = 10;
apakahKritis = true;

console.log("Nama Petugas Input:", namaPetugas);
console.log("Jumlah Stok Golongan O:", stokGolonganO);
console.log("Status Kritis?:", apakahKritis);
```
