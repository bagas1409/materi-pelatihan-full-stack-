# Hari 13: ES6+ Array Methods - Map & Filter
## Belajar Menyaring Data & Mengubah Bentuk Daftar Tanpa Perulangan Manual

Selamat datang di Hari 13! Hari ini kita akan mempelajari dua "senjata pamungkas" yang paling sering digunakan dalam pemrograman JavaScript modern dan React: **`.filter()`** dan **`.map()`**.

Jika Anda sering pusing melihat kode looping yang panjang dan penuh dengan variabel sementara, dua fungsi ini adalah solusi ajaibnya. Mari kita pelajari dengan cara yang paling santai.

---

## 1. FILTER (Menyaring Daftar Data)

### 💡 Analogi Dunia Nyata: "Ayakan Tepung / Pintu Sekuriti"
Bayangkan Anda adalah petugas keamanan di pintu masuk event donor darah PMI. Tugas Anda sederhana: **hanya izinkan masuk orang yang memakai masker**.
* Ada antrean 5 orang di luar.
* Anda mengecek mereka satu per satu.
* Yang pakai masker dipersilakan masuk, yang tidak pakai masker diminta pulang.
* Di akhir, Anda mendapatkan **kelompok baru** yang berisi orang-orang bermasker saja.

Itulah **`.filter()`**. Fungsi ini menyaring data di dalam daftar lama, membuang data yang tidak memenuhi syarat, dan menghasilkan **daftar baru yang lebih bersih**.

### Contoh Sintaks:
```javascript
const daftarAngka = [10, 15, 20, 25];
// Saring angka yang di atas 18
const angkaBesar = daftarAngka.filter(angka => angka > 18);
console.log(angkaBesar); // Hasil: [20, 25]
```

---

## 2. MAP (Mengubah Wajah/Bentuk Setiap Data)

### 💡 Analogi Dunia Nyata: "Mesin Pabrik Pengemas"
Bayangkan Anda memiliki pabrik pengemasan apel. Apel-apel mentah diletakkan di atas ban berjalan (conveyor belt).
Setiap kali apel melewati mesin, mesin akan menempelkan stiker merk **"PMI Steril"** pada apel tersebut.
* Jumlah apel sebelum masuk mesin = 5 buah.
* Jumlah apel setelah keluar mesin = 5 buah.
* Bedanya, sekarang **semua apel tersebut sudah memiliki stiker**.

Itulah **`.map()`**. Fungsi ini memutar seluruh data dari awal sampai akhir, mengubah bentuk atau struktur dari setiap data tersebut, lalu mengembalikannya menjadi **daftar baru dengan jumlah elemen yang sama persis**.

### Contoh Sintaks:
```javascript
const listNama = ["budi", "siti"];
// Ubah semua nama menjadi huruf kapital
const namaKapital = listNama.map(nama => nama.toUpperCase());
console.log(namaKapital); // Hasil: ["BUDI", "SITI"]
```

---

## 3. Studi Kasus Baru: Pendaftaran Event Donor Keliling

Mari kita terapkan pada data pendaftaran event donor darah keliling PMI. 

Kita memiliki daftar pendaftar mentah yang masuk dari formulir online. Tugas kita adalah:
1. **Filter**: Saring pendaftar yang usianya sudah cukup (minimal 17 tahun). Yang di bawah 17 tahun tidak boleh ikut donor.
2. **Map**: Ubah daftar pendaftar yang lolos tersebut menjadi format ID Card digital (hanya mengambil nama mereka dan menambahkan label nomor antrean).

### Kode Lengkap & Penjelasan Baris-per-Baris:

```javascript
// 1. Data pendaftar mentah yang masuk ke sistem
const pendaftarEvent = [
    { nama: "Rian", usia: 20 },
    { nama: "Cika", usia: 15 }, // Belum cukup umur
    { nama: "Bambang", usia: 34 },
    { nama: "Siska", usia: 16 }  // Belum cukup umur
];

console.log("=== PROSES PENYARINGAN FILTER ===");

// 2. FILTER: Menyaring pendaftar dengan syarat usia harus >= 17 tahun
const pendaftarLolos = pendaftarEvent.filter((orang) => {
    // Jika usia >= 17, return true (pertahankan di daftar baru)
    // Jika di bawah 17, return false (buang dari daftar)
    return orang.usia >= 17;
});

console.log("Pendaftar Lolos (Usia >= 17):", pendaftarLolos);
// Hasil di layar: Rian (20) dan Bambang (34)


console.log("\n=== PROSES PENEMPELAN NOMOR ANTREAN DENGAN MAP ===");

// 3. MAP: Mengubah objek pendaftar lolos menjadi string kartu antrean siap cetak
const kartuAntrean = pendaftarLolos.map((orang, indeks) => {
    // indeks dimulai dari 0, kita tambah 1 agar nomor antrean mulai dari 1
    const nomorAntrean = indeks + 1;
    return `[Antrean #${nomorAntrean}] Pendonor: ${orang.nama} (Lolos Cek Usia)`;
});

console.log(kartuAntrean);
// Hasil di layar: 
// [ '[Antrean #1] Pendonor: Rian (Lolos Cek Usia)', '[Antrean #2] Pendonor: Bambang (Lolos Cek Usia)' ]
```

---

## 4. Latihan Soal Mandiri

Anda diberi data rekam suhu penyimpanan plasma darah (cold-chain) berikut dalam satuan Celsius:
```javascript
const dataSuhuHarian = [4.2, 5.8, 1.5, 6.7, 3.9, 7.2];
```

Suhu penyimpanan plasma darah aman berada di kisaran **2.0°C hingga 6.0°C**.

1. Buatlah filter untuk menyaring suhu-suhu yang berada di luar batas aman (suhu yang **di bawah 2.0** atau **di atas 6.0**). Simpan hasilnya di variabel `suhuBahaya`.
2. Gunakan `.map()` pada array `suhuBahaya` untuk mengubah angka tersebut menjadi kalimat peringatan teks seperti:
   `"ALARM: Suhu terdeteksi tidak normal yaitu [nilai_suhu]°C!"`
3. Cetak array kalimat peringatan tersebut ke console.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
const dataSuhuHarian = [4.2, 5.8, 1.5, 6.7, 3.9, 7.2];

// Langkah 1: Saring suhu yang BAHAYA (di bawah 2.0 ATAU di atas 6.0)
const suhuBahaya = dataSuhuHarian.filter((suhu) => {
    return suhu < 2.0 || suhu > 6.0;
});

// Langkah 2: Ubah angka suhu bahaya menjadi format kalimat alarm dengan map
const pesanAlarm = suhuBahaya.map((suhu) => {
    return `ALARM: Suhu terdeteksi tidak normal yaitu ${suhu}°C!`;
});

// Langkah 3: Cetak hasilnya
console.log(pesanAlarm);

// Hasil Output:
// [
//   'ALARM: Suhu terdeteksi tidak normal yaitu 1.5°C!',
//   'ALARM: Suhu terdeteksi tidak normal yaitu 6.7°C!',
//   'ALARM: Suhu terdeteksi tidak normal yaitu 7.2°C!'
// ]
```
*Mengapa angka 4.2, 5.8, dan 3.9 tidak masuk hasil akhir?* Karena angka-angka tersebut berada di rentang 2.0 sampai 6.0 (kondisi filternya salah / `false`), sehingga dibuang dari penyaringan.
