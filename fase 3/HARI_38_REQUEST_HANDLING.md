# Hari 38: Request Handling - Query, Params, & Body Parsing
## Menangkap Data Pencarian, ID URL, dan Kiriman Formulir dari Pengguna

Selamat datang di Hari 38! Hari ini kita akan mempelajari 3 cara menangkap informasi yang dikirimkan oleh pengguna/client menuju server backend Express kita: **`req.params`**, **`req.query`**, dan **`req.body`**.

Memahami perbedaan ketiganya adalah kunci utama agar server Anda bisa memfilter stok darah dengan fleksibel dan mendeteksi ID secara akurat.

---

## 1. Tiga Pintu Masuk Informasi ke Server

### 💡 Analogi Dunia Nyata: "Mengirim Surat ke Kantor PMI"
Bayangkan ada Rumah Sakit Swasta ingin memesan darah ke kantor PMI. Mereka bisa mengirimkan detail pesanan dengan 3 cara berbeda:
1. **Ditulis di Alamat Amplop (Params / `req.params`)**: 
   * *Contoh*: Alamat tujuan surat adalah: `Kantor PMI/Kamar-Stok/Rak-A1`.
   * Di URL website: `/api/rak/:kodeRak` $\rightarrow$ `/api/rak/A1`.
2. **Ditulis di Memo Catatan Kecil (Query / `req.query`)**:
   * *Contoh*: Surat umum ke PMI Lampung, tapi ditempeli memo kuning kecil bertuliskan: `?golongan=O&urgensi=kritis`.
   * Di URL website: `/api/stok?golongan=O`
3. **Dimasukkan ke Dalam Kotak Kardus Paket (Body / `req.body`)**:
   * *Contoh*: Pengiriman dokumen tebal formulir data pasien lengkap berisi nama, riwayat penyakit, berat badan, dll. Dokumen ini diletakkan di dalam badan paket tertutup.
   * Di URL website: Tidak terlihat di alamat URL. Data dibungkus aman di dalam protokol HTTP request body.

---

## 2. Cara Menangkap Ketiganya di Express

*   **`req.params`**: Membaca placeholder dinamis yang dipasang di URL rute (menggunakan `:id`).
*   **`req.query`**: Membaca parameter tambahan yang dimulai dengan tanda tanya `?` di URL browser.
*   **`req.body`**: Membaca paket data objek mentah (JSON) yang dikirim lewat form.

---

## 3. Studi Kasus PMI: Filter Stok & Detail Rak

Mari kita buat server Express terpadu yang mempraktikkan pembacaan Params, Query, dan Body sekaligus.

### Kode Contoh Lengkap:

```javascript
// server_request.js
const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

const databaseStok = [
    { id: "S-01", rak: "A1", golDarah: "O", qty: 45 },
    { id: "S-02", rak: "A1", golDarah: "A", qty: 12 },
    { id: "S-03", rak: "B2", golDarah: "O", qty: 90 },
    { id: "S-04", rak: "B2", golDarah: "AB", qty: 3 }
];

// === 1. MEMBACA QUERY PARAMS (req.query) ===
// URL Uji coba: http://localhost:5000/api/stok?golongan=O
app.get('/api/stok', (req, res) => {
    // Tangkap nilai golongan darah dari query "?golongan=..."
    const filterGolongan = req.query.golongan;

    if (filterGolongan) {
        // Jika ada filter, saring data yang cocok
        const hasilSaring = databaseStok.filter(item => item.golDarah === filterGolongan.toUpperCase());
        return res.json(hasilSaring);
    }

    // Jika tidak ada query filter, kembalikan semua data
    res.json(databaseStok);
});

// === 2. MEMBACA PARAMS (req.params) ===
// URL Uji coba: http://localhost:5000/api/rak/A1
app.get('/api/rak/:kodeRak', (req, res) => {
    // Tangkap kodeRak dari placeholder `:kodeRak` di URL
    const kodeRakBilas = req.params.kodeRak;

    const dataRak = databaseStok.filter(item => item.rak === kodeRakBilas.toUpperCase());
    
    res.json({
        rakYangDicari: kodeRakBilas,
        isiPersediaan: dataRak
    });
});

// === 3. MEMBACA BODY (req.body) ===
app.post('/api/stok/tambah', (req, res) => {
    // Tangkap objek baru dari body JSON
    const dataBaru = req.body;

    databaseStok.push(dataBaru);

    res.json({
        pesan: "Data stok baru berhasil disisipkan",
        databaseTerbaru: databaseStok
    });
});

app.listen(PORT, () => {
    console.log(`Server Request Handling aktif di http://localhost:${PORT}`);
});
```

---

## 4. Latihan Soal Mandiri
1. Buatlah file server bernama `server_rs_request.js` di port `5000`.
2. Sediakan array data permintaan darah:
   ```javascript
   const listPermintaan = [
       { id: "REQ-01", rs: "RS Advent", status: "PENDING" },
       { id: "REQ-02", rs: "RS Urip", status: "DIANTAR" }
   ];
   ```
3. Buat rute GET `/api/permintaan/:id` (menggunakan **Params**) untuk mencari satu permintaan berdasarkan ID-nya.
4. Buat rute GET `/api/permintaan-filter` (menggunakan **Query**) yang memfilter list berdasarkan status (misal: `?status=PENDING`).

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// server_rs_request.js
const express = require('express');
const app = express();
const PORT = 5000;

const listPermintaan = [
    { id: "REQ-01", rs: "RS Advent", status: "PENDING" },
    { id: "REQ-02", rs: "RS Urip", status: "DIANTAR" }
];

// 1. Membaca Params ID
app.get('/api/permintaan/:id', (req, res) => {
    const idDicari = req.params.id;
    const ketemu = listPermintaan.find(p => p.id === idDicari.toUpperCase());
    
    if (!ketemu) {
        return res.status(404).json({ pesan: "Data tidak ditemukan!" });
    }
    res.json(ketemu);
});

// 2. Membaca Query Status
app.get('/api/permintaan-filter', (req, res) => {
    const statusFilter = req.query.status;
    
    if (statusFilter) {
        const hasil = listPermintaan.filter(p => p.status === statusFilter.toUpperCase());
        return res.json(hasil);
    }
    res.json(listPermintaan);
});

app.listen(PORT, () => console.log("Server berjalan di port 5000"));
```
*Mengapa status 404 dikirimkan saat data kosong?:* Status `404` adalah kode standar web (HTTP Status Code) untuk menandakan bahwa data yang diminta client tidak ada di database server.
*Apa fungsi toUpperCase() di kode tersebut?:* Untuk memastikan pencarian tidak sensitif terhadap huruf besar/kecil (case-insensitive). Jika client mengetik `req-01` di alamat browser, server akan otomatis mengubahnya menjadi `REQ-01` sebelum dicari.
