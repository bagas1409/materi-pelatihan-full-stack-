# Hari 7: Percabangan JS (If, Else If, Else, Switch)
## Studi Kasus: Penentuan Kategori Kelayakan Tekanan Darah (Tensi)

Selamat datang di Hari 7! Hari ini kita akan mempelajari cara membuat program mengambil keputusan berdasarkan berbagai macam kondisi yang berbeda menggunakan percabangan `if-else` dan `switch`.

---

## 1. Konsep Percabangan
Komputer tidak selalu menjalankan kode secara lurus dari atas ke bawah. Terkadang, ia harus memilih jalan yang berbeda berdasarkan kondisi tertentu.
* **`if`**: Jalankan kode ini jika kondisi bernilai `true`.
* **`else if`**: Jika kondisi di atas salah, cek kondisi baru ini.
* **`else`**: Jika semua kondisi di atas salah, jalankan kode cadangan ini.

---

## 2. Studi Kasus PMI: Klasifikasi Tensi Darah
Sebelum mendonorkan darah, petugas medis mengukur tekanan darah (Tensi/Sistolik) pendonor:
* Di bawah 90: **Tensi Rendah** (Tidak boleh donor).
* Antara 90 sampai 140: **Tensi Normal** (Layak donor).
* Di atas 140: **Tensi Tinggi** (Tidak boleh donor).

### Kode Contoh `if-else`:
```javascript
const namaPendonor = "Ahmad Dani";
const sistolik = 145; // Tekanan darah sistolik

let statusTensi = "";
let apakahBolehDonor = false;

if (sistolik < 90) {
    statusTensi = "Tekanan Darah Rendah (Hipotensi)";
    apakahBolehDonor = false;
} else if (sistolik >= 90 && sistolik <= 140) {
    statusTensi = "Tekanan Darah Normal";
    apakahBolehDonor = true;
} else {
    statusTensi = "Tekanan Darah Tinggi (Hipertensi)";
    apakahBolehDonor = false;
}

console.log("=== DETAIL PEMERIKSAAN TENSI ===");
console.log("Nama Pendonor:", namaPendonor);
console.log("Hasil Sistolik:", sistolik, "mmHg");
console.log("Status Klasifikasi:", statusTensi);
console.log("Diizinkan Lanjut Donor?:", apakahBolehDonor ? "YA" : "TIDAK");
```

---

## 3. Percabangan dengan `switch-case`
Jika Anda membandingkan satu nilai yang memiliki pilihan pasti/kategori tetap (bukan rentang angka), `switch-case` lebih rapi dibanding `if-else`.

### Kode Contoh `switch-case`:
```javascript
const jenisProdukDarah = "PRC"; // Tipe komponen darah

let deskripsiProduk = "";

switch (jenisProdukDarah) {
    case "WB":
        deskripsiProduk = "Whole Blood (Darah Lengkap)";
        break;
    case "PRC":
        deskripsiProduk = "Packed Red Cells (Sel Darah Merah Pekat)";
        break;
    case "TC":
        deskripsiProduk = "Thrombocyte Concentrate (Keping Darah)";
        break;
    default:
        deskripsiProduk = "Komponen Darah Tidak Dikenal";
}

console.log("Jenis Produk:", jenisProdukDarah);
console.log("Keterangan:", deskripsiProduk);
```

---

## 4. Latihan Soal
Suhu penyimpanan kulkas darah (Cold-Chain) diatur ketat:
1. Buat variabel `suhuKulkas` bernilai `5.5`.
2. Gunakan percabangan `if-else`:
   * Jika suhu di bawah `2.0` derajat: Cetak **"ALARM: Suhu Terlalu Dingin! Darah Bisa Rusak."**
   * Jika suhu antara `2.0` sampai `6.0` derajat: Cetak **"Status: Suhu Kulkas Optimal & Aman."**
   * Jika suhu di atas `6.0` derajat: Cetak **"ALARM: Suhu Terlalu Hangat! Risiko Bakteri."**
3. Ubah nilai `suhuKulkas` menjadi `1.5` lalu jalankan kembali untuk melihat output perubahannya.

---

## 5. Kunci Jawaban Soal
```javascript
let suhuKulkas = 5.5;

if (suhuKulkas < 2.0) {
    console.log("ALARM: Suhu Terlalu Dingin! Darah Bisa Rusak.");
} else if (suhuKulkas >= 2.0 && suhuKulkas <= 6.0) {
    console.log("Status: Suhu Kulkas Optimal & Aman.");
} else {
    console.log("ALARM: Suhu Terlalu Hangat! Risiko Bakteri.");
}

// Simulasi perubahan suhu kulkas menjadi kritis dingin
suhuKulkas = 1.5;
console.log("\n--- Suhu berubah menjadi:", suhuKulkas, "°C ---");

if (suhuKulkas < 2.0) {
    console.log("ALARM: Suhu Terlalu Dingin! Darah Bisa Rusak.");
} else if (suhuKulkas >= 2.0 && suhuKulkas <= 6.0) {
    console.log("Status: Suhu Kulkas Optimal & Aman.");
} else {
    console.log("ALARM: Suhu Terlalu Hangat! Risiko Bakteri.");
}
```
