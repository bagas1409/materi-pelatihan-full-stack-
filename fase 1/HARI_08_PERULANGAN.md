# Hari 8: Perulangan JS (For, While, ForEach)
## Studi Kasus: Menampilkan Daftar Antrean Golongan Darah Masuk

Selamat datang di Hari 8! Hari ini kita akan belajar cara menulis perulangan (*loops*) untuk mengeksekusi baris kode berkali-kali tanpa harus menulis ulang kodenya secara manual.

---

## 1. Jenis-Jenis Perulangan
Perulangan sangat berguna untuk memproses daftar data (Array) seperti daftar relawan donor atau log pemakaian darah:
1. **`for` loop**: Digunakan jika kita tahu pasti berapa kali kita ingin mengulang kode.
2. **`while` loop**: Mengulang terus-menerus selama suatu kondisi bernilai `true`.
3. **`forEach` loop**: Metode khusus array di JavaScript untuk memutar seluruh isi data dari indeks pertama sampai terakhir secara praktis.

---

## 2. Studi Kasus PMI: Memproses List Antrean Pendonor
Misalnya kita memiliki sebuah daftar (Array) nama pendonor yang sedang mengantre di ruang tunggu UDD PMI. Kita ingin menyapa mereka satu per satu sesuai urutan antreannya.

### Kode Contoh:
```javascript
// Array nama pendonor
const antreanDonor = ["Rian", "Dewi", "Bambang", "Siska"];

// 1. Menggunakan FOR loop tradisional
console.log("=== MEMANGGIL ANTREAN DENGAN FOR ===");
for (let i = 0; i < antreanDonor.length; i++) {
    // i adalah indeks urutan, dimulai dari 0
    console.log(`Nomor Antrean ${i + 1}: Saudara/i ${antreanDonor[i]} silakan masuk.`);
}

// 2. Menggunakan FOREACH (Cara paling populer di React/Modern JS)
console.log("\n=== MEMANGGIL ANTREAN DENGAN FOREACH ===");
antreanDonor.forEach((nama, indeks) => {
    console.log(`[Loket A] Antrean #${indeks + 1}: ${nama}`);
});

// 3. Menggunakan WHILE loop (Contoh pengosongan stok darah darurat)
console.log("\n=== DISTRIBUSI DARAH DARURAT ===");
let kantongDarahDarurat = 3;

while (kantongDarahDarurat > 0) {
    console.log(`Mengirim 1 Kantong. Sisa kantong darurat: ${kantongDarahDarurat}`);
    kantongDarahDarurat--; // Kurangi jumlah kantong agar loop tidak jalan selamanya
}
console.log("Stok darah darurat habis!");
```

---

## 3. Latihan Soal
Terdapat array kuantitas stok kantong darah per kategori: `[12, 4, 18, 2, 9]`.
1. Buat variabel array bernama `dataStok` berisi angka `[12, 4, 18, 2, 9]`.
2. Gunakan perulangan `for` atau `forEach` untuk membaca angka di array tersebut.
3. Di dalam perulangan, periksa jika nilai stok tersebut di bawah `5`:
   * Cetak pesan di console: **"Stok kritis! Jumlah hanya: [nilai_stok]"**.
   * Jika tidak di bawah 5, cetak pesan: **"Stok aman: [nilai_stok]"**.

---

## 4. Kunci Jawaban Soal
```javascript
const dataStok = [12, 4, 18, 2, 9];

console.log("=== MONITORING STOK HARIAN ===");
dataStok.forEach((stok, indeks) => {
    if (stok < 5) {
        console.log(`Gudang Boks #${indeks + 1} - Stok Kritis! Jumlah hanya: ${stok}`);
    } else {
        console.log(`Gudang Boks #${indeks + 1} - Stok aman: ${stok}`);
    }
});
```
