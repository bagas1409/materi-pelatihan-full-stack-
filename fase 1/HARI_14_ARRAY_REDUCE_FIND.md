# Hari 14: ES6+ Array Methods - Reduce & Find
## Belajar Mengumpulkan Total Data & Mencari Jarum di Tumpukan Jerami

Selamat datang di Hari 14! Hari ini kita akan mempelajari dua metode array modern yang sangat hebat untuk menyelesaikan tugas pencarian dan kalkulasi data: **`.find()`** dan **`.reduce()`**.

Kedua fungsi ini akan memotong puluhan baris kode pencarian manual menggunakan loop menjadi satu baris kode yang elegan dan mudah dipahami. Mari kita bahas satu per satu.

---

## 1. FIND (Mencari Satu Data Spesifik)

### 💡 Analogi Dunia Nyata: "Membaca KTP di Dompet"
Bayangkan Anda sedang mencari KTP milik **"Siti"** di dalam tumpukan tumpukan kartu identitas di meja resepsionis PMI.
* Anda mengambil kartu pertama: *"Bukan Siti."*
* Anda mengambil kartu kedua: *"Ini Siti! Ketemu!"*
* Begitu kartu Siti ditemukan, **Anda langsung berhenti mencari**. Anda tidak perlu melanjutkan mengecek kartu-kartu di bawahnya karena target pencarian Anda sudah di genggaman.

Itulah **`.find()`**. Fungsi ini memutar daftar dari atas ke bawah, mencari satu data pertama yang cocok dengan syarat Anda, mengambil objek datanya utuh, dan **seketika menghentikan putaran**. Jika tidak ada yang cocok, ia mengembalikan nilai kosong (`undefined`).

### Contoh Sintaks:
```javascript
const listAngka = [5, 12, 8, 130, 44];
// Cari angka pertama yang lebih besar dari 10
const ketemu = listAngka.find(angka => angka > 10);
console.log(ketemu); // Hasil: 12 (Angka 130 dan 44 diabaikan karena 12 sudah ketemu duluan)
```

---

## 2. REDUCE (Mengumpulkan & Mengakumulasikan Data)

### 💡 Analogi Dunia Nyata: "Celengan Babi / Kalkulator Kasir"
Bayangkan Anda memiliki celengan koin. Di atas meja ada tumpukan koin dengan nilai pecahan berbeda: `Rp100`, `Rp500`, dan `Rp1000`.
Anda ingin tahu berapa jumlah seluruh uang Anda di dalam celengan tersebut.
* Anda mulai dengan celengan kosong: **Nilai Awal = 0**.
* Anda masukkan koin pertama (`Rp100`): Isi celengan sekarang = **Rp100**.
* Anda masukkan koin kedua (`Rp500`): Isi celengan bertambah = **Rp600**.
* Anda masukkan koin ketiga (`Rp1000`): Isi celengan bertambah = **Rp1600**.
* Di akhir, Anda mendapatkan **satu angka total tunggal**: `Rp1600`.

Itulah **`.reduce()`**. Fungsi ini mengumpulkan (mengakumulasikan) seluruh nilai di dalam daftar menjadi **satu nilai tunggal akhir** (bisa berupa angka total, atau bahkan teks gabungan).

---

## 3. Studi Kasus Baru: Pengeluaran Darah Harian UDD PMI

Mari kita satukan ilmu `.find()` dan `.reduce()` pada data pengeluaran kantong darah harian dari gudang PMI Lampung.

Kita memiliki data log transaksi hari ini. Kita ingin:
1. **Find**: Mencari transaksi pengeluaran khusus yang dilakukan oleh Kurir bernama **"Andi"** untuk melihat detail jam dan tujuannya.
2. **Reduce**: Menghitung jumlah total kantong darah yang berhasil keluar sepanjang hari ini untuk laporan harian kepala cabang.

### Kode Lengkap & Penjelasan Baris-per-Baris:

```javascript
// 1. Data log pengeluaran darah hari ini
const logPengeluaran = [
    { idTx: "TX-001", kurir: "Budi", tujuanRS: "RS Urip", jumlahKantong: 5 },
    { idTx: "TX-002", kurir: "Andi", tujuanRS: "RS Advent", jumlahKantong: 8 },
    { idTx: "TX-003", kurir: "Siti", tujuanRS: "RS Graha", jumlahKantong: 12 },
    { idTx: "TX-004", kurir: "Andi", tujuanRS: "RS Bhayangkara", jumlahKantong: 3 }
];

console.log("=== 1. PENCARIAN TRANSAKSI ANDI DENGAN FIND ===");

// 2. FIND: Mencari data transaksi pertama yang diantar oleh kurir "Andi"
const transaksiAndi = logPengeluaran.find((transaksi) => {
    return transaksi.kurir === "Andi";
});

console.log(transaksiAndi);
// Hasil di layar: { idTx: 'TX-002', kurir: 'Andi', tujuanRS: 'RS Advent', jumlahKantong: 8 }
// Perhatikan: TX-004 tidak masuk karena .find() langsung berhenti saat menemukan TX-002


console.log("\n=== 2. MENGHITUNG TOTAL KANTONG DENGAN REDUCE ===");

// 3. REDUCE: Menjumlahkan seluruh jumlahKantong di dalam array
// Parameter pertama adalah fungsi akumulator
// Parameter kedua adalah angka awal akumulator (kita set ke 0)
const totalKantongKeluar = logPengeluaran.reduce((celenganTotal, transaksi) => {
    // celenganTotal akan menampung nilai kumulatif sementara
    // transaksi adalah baris data yang sedang diproses
    return celenganTotal + transaksi.jumlahKantong;
}, 0);

console.log(`Laporan: Total darah keluar hari ini adalah ${totalKantongKeluar} kantong.`);
// Hasil di layar: Laporan: Total darah keluar hari ini adalah 28 kantong.
```

---

## 4. Latihan Soal Mandiri

Diberikan data pendaftaran relawan donor darah PMI berikut:
```javascript
const daftarRelawanPMI = [
    { id: "DON-10", nama: "Eko", golDarah: "A", totalDonor: 3 },
    { id: "DON-20", nama: "Dewi", golDarah: "AB", totalDonor: 15 },
    { id: "DON-30", nama: "Rian", golDarah: "O", totalDonor: 7 },
    { id: "DON-40", nama: "Siska", golDarah: "AB", totalDonor: 2 }
];
```

1. Gunakan **`.find()`** untuk mencari satu data relawan pertama yang bergolongan darah `"AB"`. Simpan hasilnya di variabel `relawanAbUrgent`.
2. Gunakan **`.reduce()`** untuk menghitung total akumulasi seluruh sumbangan donor darah (`totalDonor`) dari keempat relawan di atas. Simpan hasilnya di variabel `totalSumbanganDarah`.
3. Tampilkan hasil pencarian relawan AB dan angka total sumbangan darah ke console.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
const daftarRelawanPMI = [
    { id: "DON-10", nama: "Eko", golDarah: "A", totalDonor: 3 },
    { id: "DON-20", nama: "Dewi", golDarah: "AB", totalDonor: 15 },
    { id: "DON-30", nama: "Rian", golDarah: "O", totalDonor: 7 },
    { id: "DON-40", nama: "Siska", golDarah: "AB", totalDonor: 2 }
];

// Langkah 1: Gunakan .find() untuk mencari satu orang golongan darah AB pertama
const relawanAbUrgent = daftarRelawanPMI.find((relawan) => {
    return relawan.golDarah === "AB";
});

// Langkah 2: Gunakan .reduce() untuk menjumlahkan semua totalDonor
const totalSumbanganDarah = daftarRelawanPMI.reduce((total, relawan) => {
    return total + relawan.totalDonor;
}, 0); // Nilai awal total adalah 0

// Langkah 3: Cetak hasilnya
console.log("Relawan AB ditemukan:", relawanAbUrgent);
console.log("Total Donasi Seluruh Relawan:", totalSumbanganDarah, "kali donor.");

// Hasil Output:
// Relawan AB ditemukan: { id: 'DON-20', nama: 'Dewi', golDarah: 'AB', totalDonor: 15 }
// Total Donasi Seluruh Relawan: 27 kali donor.
```
*Kenapa Siska (DON-40) yang juga bergolongan darah AB tidak muncul di relawanAbUrgent?* Karena `.find()` menghentikan proses pencarian setelah menemukan Dewi (DON-20) yang berada di urutan atas.
*Dari mana angka 27 diperoleh?* Hasil penjumlahan dari `3 + 15 + 7 + 2 = 27`.
