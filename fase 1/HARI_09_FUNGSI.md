# Hari 9: Fungsi JS - Deklarasi, Parameter & Return Value
## Studi Kasus: Fungsi Konversi Volume Darah & Estimasi Kebutuhan

Selamat datang di Hari 9! Hari ini kita akan belajar tentang **Fungsi (Function)**. Fungsi adalah kumpulan baris kode yang diberi nama, sehingga bisa dipanggil berulang-ulang dengan parameter yang berbeda tanpa menulis ulang baris kodenya.

---

## 1. Anatomi Fungsi
Sebuah fungsi memiliki beberapa bagian utama:
1. **Nama Fungsi**: Label untuk memanggil fungsi tersebut.
2. **Parameter**: Variabel input yang diterima oleh fungsi untuk diolah di dalam blok kodenya (ditulis di dalam tanda kurung `(...)`).
3. **Return Value (Nilai Kembalian)**: Hasil akhir pekerjaan fungsi yang dikirim keluar menggunakan kata kunci `return`.

---

## 2. Studi Kasus PMI: Konversi Satuan & Kalkulator Kebutuhan Darah
Biasanya, dokter memesan komponen darah dalam satuan **"Kantong"** (*Bags*). Namun, mesin medis membaca kapasitas dalam satuan **"Mili-liter (ml)"**. Kita akan membuat fungsi konversi otomatis di mana rata-rata 1 kantong darah berisi `350 ml`.

### Kode Contoh:
```javascript
// 1. Fungsi Deklarasi untuk Konversi Kantong ke Mili-liter
function konversiKeMl(jumlahKantong) {
    const volumePerKantong = 350; // 350 ml
    const totalVolume = jumlahKantong * volumePerKantong;
    return totalVolume; // Mengembalikan hasil perhitungan keluar fungsi
}

// 2. Memanggil fungsi konversi
const kebutuhanRumahSakit = 8; // 8 Kantong
const volumeRill = konversiKeMl(kebutuhanRumahSakit);

console.log("=== DETAIL ESTIMASI LOGISTIK ===");
console.log("Dibutuhkan:", kebutuhanRumahSakit, "Kantong");
console.log("Total Volume Darah:", volumeRill, "ml");


// 3. Fungsi dengan Banyak Parameter (Pengecekan Kebutuhan Stok Darah Penyangga)
function hitungKekuranganStok(stokSaatIni, stokMinimumTarget) {
    if (stokSaatIni < stokMinimumTarget) {
        return stokMinimumTarget - stokSaatIni;
    } else {
        return 0; // Stok sudah cukup, tidak ada kekurangan
    }
}

// Memanggil fungsi kekurangan stok untuk Golongan Darah B
const stokGolonganB = 12;
const targetMinB = 20;

const jumlahKekurangan = hitungKekuranganStok(stokGolonganB, targetMinB);
console.log(`\nGolongan Darah B kekurangan sebanyak: ${jumlahKekurangan} Kantong.`);
```

---

## 3. Latihan Soal
Setiap proses donor darah sukses, pendonor mendapatkan penambahan **10 poin loyalitas**.
1. Buatlah sebuah fungsi bernama `hitungPoinDonasi` yang menerima parameter `jumlahDonorSukses`.
2. Di dalam fungsi tersebut, kalikan `jumlahDonorSukses` dengan `10` untuk menghitung total poin.
3. Kembalikan nilai total poin tersebut menggunakan kata kunci `return`.
4. Panggil fungsi tersebut dengan nilai parameter `6` (relawan sudah donor 6 kali), dan simpan hasilnya di variabel `poinRelawan`.
5. Tampilkan `poinRelawan` ke console.

---

## 4. Kunci Jawaban Soal
```javascript
function hitungPoinDonasi(jumlahDonorSukses) {
    const poinPerDonor = 10;
    const totalPoin = jumlahDonorSukses * poinPerDonor;
    return totalPoin;
}

const poinRelawan = hitungPoinDonasi(6);
console.log("Total Poin Akumulasi Relawan:", poinRelawan, "Poin");
// Hasil output: 60 Poin
```
