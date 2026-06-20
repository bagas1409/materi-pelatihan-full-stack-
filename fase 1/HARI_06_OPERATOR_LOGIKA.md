# Hari 6: Operator Aritmatika, Perbandingan & Logika JS
## Studi Kasus: Validasi Kelayakan Pendonor Darah

Selamat datang di Hari 6! Hari ini kita akan belajar cara memanipulasi data angka menggunakan matematika dasar, membandingkan dua nilai, dan menghubungkan logika keputusan menggunakan operator JavaScript.

---

## 1. Operator Aritmatika (Matematika)
Digunakan untuk melakukan perhitungan matematika dasar:
* `+` (Pertambahan)
* `-` (Pengurangan)
* `*` (Perkalian)
* `/` (Pembagian)

---

## 2. Operator Perbandingan (Comparison)
Digunakan untuk membandingkan dua nilai. Hasil perbandingannya selalu berupa **Boolean** (`true` atau `false`):
* `>` (Lebih besar dari)
* `<` (Lebih kecil dari)
* `>=` (Lebih besar atau sama dengan)
* `<=` (Lebih kecil atau sama dengan)
* `===` (Sama dengan secara presisi/tipe data sama)
* `!==` (Tidak sama dengan secara presisi)

---

## 3. Operator Logika (Logical)
Digunakan untuk menggabungkan lebih dari satu kondisi kelayakan:
* `&&` (DAN / AND): Bernilai `true` jika **SEMUA** kondisi bernilai benar.
* `||` (ATAU / OR): Bernilai `true` jika **SALAH SATU** kondisi saja bernilai benar.
* `!` (TIDAK / NOT): Membalikkan nilai Boolean (dari `true` menjadi `false`, dan sebaliknya).

---

## 4. Studi Kasus PMI: Kelayakan Pendonor
Seorang pendonor boleh mendonorkan darahnya jika memenuhi syarat minimum:
1. Usia minimal 17 tahun.
2. Berat badan minimal 45 kg.
3. Tidak sedang mengonsumsi obat antibiotik dalam 3 hari terakhir.

### Kode Contoh:
```javascript
// Data calon pendonor
const namaCalon = "Siti Rahma";
const usiaCalon = 19;
const beratBadanCalon = 48;
const sedangMinumObat = false; // true jika minum obat, false jika sehat

// 1. Cek kelayakan menggunakan perbandingan
const isUsiaCukup = usiaCalon >= 17;        // Hasil: true
const isBeratCukup = beratBadanCalon >= 45; // Hasil: true
const isSehat = sedangMinumObat === false;  // Hasil: true

// 2. Hubungkan semua kondisi dengan logika AND (&&)
// Calon harus cukup usia DAN cukup berat badan DAN sehat
const apakahBolehDonor = isUsiaCukup && isBeratCukup && isSehat;

console.log("=== HASIL EVALUASI DONOR ===");
console.log("Nama Calon:", namaCalon);
console.log("Cukup Usia?:", isUsiaCukup);
console.log("Cukup Berat?:", isBeratCukup);
console.log("Kondisi Sehat (Bebas Obat)?:", isSehat);
console.log("STATUS AKHIR - DIPERBOLEHKAN DONOR?:", apakahBolehDonor);
```

---

## 5. Latihan Soal
Setiap kantong darah berkapasitas rata-rata `350 ml`.
1. Buat variabel `jumlahKantong` bernilai `5`.
2. Hitung total volume darah dalam mili-liter dengan mengalikan `jumlahKantong` dengan `350`. Simpan hasilnya di variabel `totalVolume`.
3. Buat variabel `usiaPendonor` bernilai `16`.
4. Buat variabel `beratBadan` bernilai `50`.
5. Tentukan status kelayakan donor dengan logika AND (`&&`), di mana pendonor harus berusia minimal 17 tahun DAN berat badan minimal 45 kg. Simpan di variabel `isLayak`.
6. Tampilkan `totalVolume` dan `isLayak` ke console.

---

## 6. Kunci Jawaban Soal
```javascript
const jumlahKantong = 5;
const volumePerKantong = 350; // dalam ml

// 1. Aritmatika perkalian
const totalVolume = jumlahKantong * volumePerKantong;

// 2. Data pendonor
const usiaPendonor = 16;
const beratBadan = 50;

// 3. Evaluasi perbandingan & logika
const isLayak = (usiaPendonor >= 17) && (beratBadan >= 45);

console.log("Total Volume Darah disumbangkan:", totalVolume, "ml");
console.log("Apakah pendonor layak donor?:", isLayak); // Hasil: false karena usia baru 16
```
