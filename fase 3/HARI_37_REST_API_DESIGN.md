# Hari 37: REST API Design & Routing di Express
## Merancang Alamat Endpoint API untuk Mengirim Data Stok & Permintaan Darah

Selamat datang di Hari 37! Hari ini kita akan mempelajari cara merancang **REST API** dan sistem **Routing** di Express. 

REST API adalah standar penamaan alamat URL server yang rapi dan teratur agar programmer frontend (React) bisa menebak dengan mudah ke mana mereka harus menembak data.

---

## 1. Apa itu REST API dan HTTP Methods?

### 💡 Analogi Dunia Nyata: "Lemari Arsip Kantor PMI"
Bayangkan di kantor PMI terdapat lemari berkas fisik berlabel **"Daftar Permintaan Darah Swasta"**.
Untuk mengelola berkas tersebut, ada 4 tindakan utama (kita sebut CRUD):
1. **Melihat isi berkas** $\rightarrow$ Kita sebut tindakan **`GET`**.
2. **Membuat berkas baru** $\rightarrow$ Kita sebut tindakan **`POST`**.
3. **Mengedit isi berkas lama** $\rightarrow$ Kita sebut tindakan **`PUT` / `PATCH`**.
4. **Membakar/menghapus berkas** $\rightarrow$ Kita sebut tindakan **`DELETE`**.

Di dunia backend, 4 tindakan ini dinamakan **HTTP Methods**. Kita menyatukannya dengan alamat URL yang dinamakan **Endpoint API**.

### Standar Penulisan Endpoint REST API PMI:
*   `GET /api/stok` $\rightarrow$ Mengambil semua daftar stok darah.
*   `POST /api/stok` $\rightarrow$ Menambah stok kantong darah baru.
*   `GET /api/permintaan` $\rightarrow$ Mengambil semua riwayat permintaan darah RS.
*   `POST /api/permintaan` $\rightarrow$ Membuat form pengajuan darah CITO baru.

---

## 2. Mengirim Balasan Berupa JSON
Web modern tidak lagi bertukar teks mentah biasa, melainkan menggunakan format **JSON** (JavaScript Object Notation) — format objek yang bisa langsung dibaca oleh JavaScript dan React.

Di Express, kita menggunakan `res.json()` sebagai pengganti `res.send()`:
```javascript
res.json({
    sukses: true,
    stokDarahO: 142
});
```

---

## 3. Studi Kasus PMI: Membuat Endpoint Rute Stok dan Permintaan

Mari kita buat server Express yang menyajikan data stok darah dan menerima data permintaan darah baru.

### Kode Contoh Lengkap:

```javascript
// server_api.js
const express = require('express');
const app = express();
const PORT = 5000;

// Wajib dipasang agar server Express bisa membaca input data berformat JSON (Body Parser)
app.use(express.json());

// Database tiruan sementara (In-Memory Database)
let databaseStok = [
    { gol: "A", qty: 25 },
    { gol: "O", qty: 156 }
];

let databasePermintaan = [];

// 1. ENDPOINT GET: Mengambil data persediaan darah
app.get('/api/stok', (req, res) => {
    res.json({
        pesan: "Berhasil mengambil data persediaan UDD",
        data: databaseStok
    });
});

// 2. ENDPOINT POST: Membuat pengajuan darah baru dari RS Swasta
app.post('/api/permintaan', (req, res) => {
    // Membaca data yang dikirim oleh Rumah Sakit dari luar (req.body)
    const dataMasuk = req.body;

    // Tambahkan data masuk ke database tiruan
    databasePermintaan.push(dataMasuk);

    console.log("Notifikasi: Ada permintaan CITO masuk!", dataMasuk);

    // Kirim konfirmasi balik ke RS
    res.json({
        sukses: true,
        pesan: "Permintaan CITO berhasil dicatat di antrean pusat.",
        jumlahAntreanSaatIni: databasePermintaan.length
    });
});

app.listen(PORT, () => {
    console.log(`REST API Server aktif di http://localhost:${PORT}`);
});
```

---

## 4. Latihan Soal Mandiri
1. Buatlah file server bernama `server_relawan.js`.
2. Buat database array tiruan bernama `databaseRelawan`.
3. Sediakan rute:
   * `GET /api/relawan` $\rightarrow$ mengembalikan seluruh isi data relawan.
   * `POST /api/relawan` $\rightarrow$ menambahkan relawan baru ke dalam array `databaseRelawan`.
4. Pastikan response bertipe JSON dengan struktur yang rapi.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// server_relawan.js
const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

let databaseRelawan = [
    { id: "DON-01", nama: "Budi Santoso" }
];

// Rute mengambil data
app.get('/api/relawan', (req, res) => {
    res.json(databaseRelawan);
});

// Rute menambah data
app.post('/api/relawan', (req, res) => {
    const relawanBaru = req.body;
    databaseRelawan.push(relawanBaru);
    
    res.json({
        status: "Berhasil terdaftar",
        dataBaru: relawanBaru
    });
});

app.listen(PORT, () => {
    console.log("Server API Relawan aktif di port 5000");
});
```
*Mengapa app.use(express.json()) sangat wajib ditulis?:* Tanpa baris tersebut, Express tidak akan bisa membongkar kiriman paket JSON yang dikirim oleh client. Nilai `req.body` akan selalu bernilai kosong (`undefined`) dan program Anda akan memproses data kosong yang merusak database.
*Kapan menggunakan GET dan kapan menggunakan POST?:* Gunakan `GET` jika tujuan Anda hanya membaca data tanpa memodifikasi apapun di database (aman & berulang-ulang). Gunakan `POST` jika Anda berniat mengirim data sensitif baru yang akan merubah/menambah isi database server.
