# Hari 12: ES6+ Arrow Functions & Destructuring
## Belajar Menulis Kode Lebih Singkat & Membongkar Isi Objek Sekali Sentuh

Selamat datang di Hari 12! Hari ini kita akan mempelajari dua fitur JavaScript modern yang sering membuat pemula bingung karena bentuk tulisannya yang aneh: **Arrow Functions (Fungsi Panah)** dan **Destructuring (Membongkar Data)**. 

Kita akan kupas tuntas satu per satu dengan gaya bahasa yang paling sederhana, lengkap dengan analogi dunia nyata.

---

## 1. DESTURING (Membongkar Paket Data)

### 💡 Analogi Dunia Nyata: "Membuka Paket Belanjaan"
Bayangkan Anda menerima paket kiriman dari kurir. Paket tersebut berisi **seragam petugas PMI**, **stetoskop**, dan **alat tensi**.

Jika menggunakan **cara lama (Tanpa Destructuring)**:
Setiap kali Anda ingin memakai stetoskop, Anda harus memanggil kurir dan paketnya secara lengkap:
- *"Saya ambil stetoskop dari paket kurir."*
- *"Saya ambil seragam dari paket kurir."*
- *"Saya ambil alat tensi dari paket kurir."*

Di kode JavaScript, menulis seperti itu sangat melelahkan:
```javascript
// Objek paket
const paketKurir = {
    seragam: "Baju PMI Merah",
    alatMedis: "Stetoskop Elite",
    tensi: "Tensi Digital"
};

// Cara lama yang melelahkan (mengulang-ulang tulisan "paketKurir")
const seragam = paketKurir.seragam;
const alatMedis = paketKurir.alatMedis;
const tensi = paketKurir.tensi;
```

Jika menggunakan **cara baru (Destructuring)**:
Anda langsung membuka kardus paket tersebut di atas meja, lalu mengambil barang-barang yang Anda butuhkan dan menaruhnya di tempat masing-masing secara sekaligus!
```javascript
// Cara baru yang cepat (Destructuring)
const { seragam, alatMedis, tensi } = paketKurir;
```
*Artinya:* "Komputer, tolong buka objek `paketKurir`, ambil isi di dalam label `seragam`, `alatMedis`, dan `tensi`, lalu buatkan variabel mandiri dengan nama yang sama!"

---

## 2. ARROW FUNCTIONS (Fungsi Panah `=>`)

### 💡 Analogi Dunia Nyata: "Bahasa Isyarat / Singkatan"
Bayangkan di kantor PMI, setiap kali ada orang masuk membawa kantong darah, Anda harus berteriak lantang:
*"Saya menyatakan dengan ini bahwa saya akan melakukan perhitungan jumlah volume darah dikali 350!"* (Ini seperti menulis kata kunci `function` dan `return` di JavaScript).

Lama-lama tenggorokan Anda sakit. Akhirnya Anda dan tim sepakat membuat bahasa isyarat/singkatan cepat: cukup buat tanda panah dengan jari tangan!

Itulah **Arrow Function**. Kita membuang kata kunci `function` yang panjang dan menggantinya dengan simbol panah `=>`.

### Perbandingan Penulisan:

* **Cara Lama (Sangat Formal)**:
  ```javascript
  function hitungVolume(jumlahKantong) {
      return jumlahKantong * 350;
  }
  ```

* **Cara Baru (Arrow Function)**:
  ```javascript
  const hitungVolume = (jumlahKantong) => {
      return jumlahKantong * 350;
  };
  ```

* **Cara Baru (Bahan Paling Singkat)**:
  Jika fungsi Anda sangat sederhana dan hanya memiliki **satu baris perintah**, Anda boleh membuang kurung kurawal `{}` dan kata kunci `return`. Komputer sudah pintar dan tahu kalau baris tunggal itu pasti yang dikembalikan (*return*).
  ```javascript
  const hitungVolume = (jumlahKantong) => jumlahKantong * 350;
  ```

---

## 3. Studi Kasus Baru: Pengiriman Ambulans Darurat PMI

Mari kita satukan kedua ilmu di atas dalam sebuah kasus nyata: **Mengolah data pemesanan Ambulans Darurat dari Rumah Sakit**.

Ada objek berisi detail permintaan ambulans, dan kita ingin membuat sistem yang mengekstrak informasi tersebut lalu menghasilkan pesan instruksi ke sopir ambulans secara cepat.

### Kode Lengkap & Penjelasan Baris-per-Baris:

```javascript
// 1. Data mentah permintaan ambulans masuk ke sistem
const requestAmbulans = {
    nomorTiket: "AMB-2026-09",
    namaPasien: "Pak Zulkifli",
    tujuanRS: "RS Urip Sumoharjo",
    tingkatDarurat: "CRITICAL", // Status darurat
    alatPendukung: "Tabung Oksigen"
};

// 2. Destructuring: Membongkar isi objek requestAmbulans sekali sentuh
// Kita ambil namaPasien, tujuanRS, dan alatPendukung untuk diserahkan ke sopir
const { namaPasien, tujuanRS, alatPendukung } = requestAmbulans;

// 3. Arrow Function Singkat: Membuat format instruksi sopir
// Fungsi menerima 3 input dan menggabungkannya menggunakan backtick (`)
const buatInstruksiSopir = (nama, rs, alat) => `🚨 JALUR CEPAT: Jemput ${nama}, bawa ke ${rs}. SIAPKAN: ${alat}!`;

// 4. Jalankan fungsi dan cetak hasilnya
const instruksiFinal = buatInstruksiSopir(namaPasien, tujuanRS, alatPendukung);
console.log(instruksiFinal);
```

### 🧐 Penjelasan Detail Alur Kerja Kode:
1. Komputer membaca objek `requestAmbulans`.
2. Di baris `const { namaPasien, ... } = requestAmbulans`, komputer membongkar objek tersebut. Sekarang kita punya variabel mandiri bernama `namaPasien` (berisi `"Pak Zulkifli"`), `tujuanRS` (berisi `"RS Urip Sumoharjo"`), dan `alatPendukung` (berisi `"Tabung Oksigen"`).
3. Komputer membaca deklarasi fungsi panah `buatInstruksiSopir`. Fungsi ini tidak memakai kurung kurawal `{}` karena langsung mengembalikan teks.
4. Fungsi dipanggil, teks dinamis tercipta, sopir ambulans mendapatkan instruksi presisi di layarnya.

---

## 4. Latihan Soal Mandiri

Diberikan data logistik peralatan donor darah berikut:
```javascript
const logistikPMI = {
    namaBarang: "Jarum Donor 16G",
    stokTersisa: 80,
    lokasiRak: "Rak Steril B3"
};
```

1. Salin objek `logistikPMI` di atas ke editor kode Anda.
2. Gunakan **Destructuring** untuk mengeluarkan variabel `namaBarang`, `stokTersisa`, dan `lokasiRak` secara bersamaan.
3. Buatlah **Arrow Function** bernama `cekApakahHarusBeli` yang menerima parameter `stok`. Fungsi ini harus memeriksa: jika `stok` di bawah `100` unit, kembalikan teks `"HARUS BELI BARU"`, jika tidak kembalikan `"STOK AMAN"`. (Tulis dengan format satu baris tersingkat tanpa kata kunci `return`).
4. Panggil fungsi tersebut dengan nilai `stokTersisa` hasil destructuring, lalu tampilkan laporan lengkap di console dengan format:
   `Barang: [namaBarang] | Status: [Hasil Panggilan Fungsi] | Lokasi: [lokasiRak]`

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
const logistikPMI = {
    namaBarang: "Jarum Donor 16G",
    stokTersisa: 80,
    lokasiRak: "Rak Steril B3"
};

// Langkah 1: Bongkar objek dengan Destructuring
const { namaBarang, stokTersisa, lokasiRak } = logistikPMI;

// Langkah 2: Buat Arrow Function super singkat satu baris
const cekApakahHarusBeli = (stok) => stok < 100 ? "HARUS BELI BARU" : "STOK AMAN";

// Langkah 3: Panggil fungsi & cetak laporan menggunakan backticks (`)
const statusBarang = cekApakahHarusBeli(stokTersisa);
console.log(`Barang: ${namaBarang} | Status: ${statusBarang} | Lokasi: ${lokasiRak}`);

// Hasil Output:
// Barang: Jarum Donor 16G | Status: HARUS BELI BARU | Lokasi: Rak Steril B3
```
*Kenapa outputnya "HARUS BELI BARU"?* Karena angka `stokTersisa` yang kita bongkar adalah `80`, dan `80` lebih kecil dari `100`, sehingga logika fungsi menghasilkan `"HARUS BELI BARU"`.
