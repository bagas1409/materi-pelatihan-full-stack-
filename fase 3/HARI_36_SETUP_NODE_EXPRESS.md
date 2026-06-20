# Hari 36: Setup Node.js & Pembuatan Server Express.js Pertama
## Mengaktifkan Mesin Belakang Layar (Backend) untuk Menyajikan Data PMI

Selamat datang di Hari 36! Hari ini kita memasuki **Fase 3 (Backend REST API dengan Node.js, Express, & Prisma)**. 

Hingga Hari 35 kemarin, kita baru mempelajari cara merancang halaman depan (Frontend React). Namun, frontend hanyalah "casing luar" kosmetik. Tanpa backend, data stok darah yang diketik akan langsung hilang begitu browser di-refresh. Mulai hari ini, kita akan membuat server backend yang bertugas menerima, mengolah, dan menyimpan data secara permanen.

---

## 1. Apa itu Node.js dan Express.js?

### 💡 Analogi Dunia Nyata: "Dapur Restoran"
Bayangkan sebuah restoran steak.
* **Frontend (React)**: Adalah meja makan, dekorasi lampu, piring cantik, dan menu kertas yang dibaca oleh pengunjung.
* **Backend (Node.js & Express)**: Adalah area dapur tertutup di belakang pintu. Di sanalah koki, kompor, pisau, lemari es bahan baku (database), dan resep memasak berada. Pengunjung tidak melihat dapur ini, namun steak lezat hanya bisa tersaji jika dapur bekerja dengan benar.
* **Node.js**: Adalah kompor/mesin utama dapur yang memungkinkan JavaScript berjalan di komputer server (bukan di browser).
* **Express.js**: Adalah asisten koki (framework) yang membantu kita membagi-bagi tugas pesanan makanan secara cepat agar koki tidak pusing.

---

## 2. Langkah Inisialisasi Proyek Node.js Pertama

Di komputer server, kita harus membuat folder baru dan menginisialisasi berkas manajemen paket (`package.json`).

### Langkah 1: Inisialisasi npm
Buka terminal Anda dan ketik:
```bash
npm init -y
```
*Perintah ini membuat file `package.json` yang mencatat daftar belanja pustaka (dependencies) proyek backend kita.*

### Langkah 2: Menginstal Express.js
Ketik di terminal:
```bash
npm install express
```

---

## 3. Studi Kasus PMI: Membuat Server Express Pertama

Mari kita rancang server minimalis yang akan mendengarkan perintah di Port `5000` komputer kita, lalu membalas dengan teks selamat datang saat dihubungi.

### Kode Contoh Lengkap:

Buat berkas bernama `server.js` di folder latihan Anda:

```javascript
// server.js

// 1. Impor pustaka Express yang sudah kita install
const express = require('express');

// 2. Nyalakan mesin asisten koki Express
const app = express();

// Tentukan nomor kamar port server (default 5000)
const PORT = 5000;

// 3. Daftarkan penerimaan tamu (Routing Dasar)
// Jika ada pengunjung mengetik alamat "http://localhost:5000/" di browser
app.get('/', (req, res) => {
    // req = Request (Data yang dibawa pengunjung)
    // res = Response (Jawaban dari server dapur)
    res.send("Halo! Ini adalah server backend UDD PMI Lampung.");
});

// 4. Aktifkan server agar terus berjaga mendengarkan panggilan
app.listen(PORT, () => {
    console.log(`=== SERVER UTAMA BACKEND PMI AKTIF ===`);
    console.log(`Server berjalan lancar di: http://localhost:${PORT}`);
});
```

### Cara Menjalankan Server:
Ketik di terminal Anda:
```bash
node server.js
```
Buka browser Anda dan kunjungi `http://localhost:5000/`. Anda akan melihat tulisan *"Halo! Ini adalah server backend UDD PMI Lampung."* muncul di layar!

---

## 4. Latihan Soal Mandiri
1. Buatlah server Express baru di berkas bernama `app_rs.js`.
2. Pasang port server pada nomor `8080`.
3. Buat rute get baru dengan alamat `/status` yang jika diakses via browser akan menampilkan teks:
   `"STATUS SERVER RS: Terhubung aman ke pusat data PMI."`
4. Jalankan server tersebut menggunakan perintah node, lalu buktikan dengan membuka browser di port 8080.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// app_rs.js
const express = require('express');
const app = express();
const PORT = 8080;

// Membuat rute status
app.get('/status', (req, res) => {
    res.send("STATUS SERVER RS: Terhubung aman ke pusat data PMI.");
});

// Mengaktifkan server
app.listen(PORT, () => {
    console.log(`Server Rumah Sakit berjalan di http://localhost:${PORT}`);
});
```
*Mengapa port 8080 yang digunakan?:* Port adalah "nomor jendela pintu masuk" di komputer Anda. Satu komputer bisa menjalankan banyak server sekaligus asal nomor portnya dibedakan (misal React di 3000, Express PMI di 5000, Express RS di 8080).
*Apa fungsi res.send()?:* Fungsi ini digunakan untuk mengirimkan balasan akhir berupa string teks mentah kembali ke browser client yang melakukan request.
