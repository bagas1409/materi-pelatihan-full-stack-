# Hari 41: Arsitektur MCR (Model-Controller-Route)
## Memecah dan Merapikan Struktur Folder Backend Agar Mudah Dikelola

Selamat datang di Hari 41! Hari ini kita akan mempelajari pola arsitektur **MCR (Model, Controller, Route)** — sering juga dikenal sebagai MVC. 

Di awal latihan (Hari 36 - 40), kita menuliskan semua kode server di dalam satu file tunggal `server.js`. Di dunia nyata, jika aplikasi Anda memiliki 50 fitur, file `server.js` Anda akan membengkak menjadi 5.000 baris kode. Sangat melelahkan untuk dibaca! Kita akan membagi kode tersebut ke dalam laci-laci folder khusus.

---

## 1. Apa itu Arsitektur MCR?

### 💡 Analogi Dunia Nyata: "Manajemen Restoran yang Teratur"
Bayangkan alur pemesanan makanan di restoran profesional:
1. **Route (Pelayan Restoran / Waiter)**: 
   * Tugasnya hanya menyambut tamu di meja makan, menanyakan pesanan, lalu mengantarkan daftar pesanan tersebut ke dapur. Pelayan **tidak memasak** steak sendiri.
   * Di backend: **Route** hanya mencocokkan alamat URL (misal `/api/stok`) lalu menyerahkan tugas ke Controller yang tepat.
2. **Controller (Koki Dapur / Chef)**:
   * Tugasnya adalah memasak steak. Koki meracik resep, menentukan tingkat kematangan, dan mengatur saus. Koki **tidak mengambil sapi hidup** langsung dari peternakan. Koki meminta bahan baku dari gudang penyimpanan.
   * Di backend: **Controller** berisi logika bisnis utama (validasi data, looping, error handling) dan meminta data dari Model.
3. **Model (Gudang Bahan Baku / Kulkas Bahan)**:
   * Tugasnya hanya menyimpan, menyusun, dan mengambil bahan makanan mentah. Gudang tidak peduli bagaimana koki memasaknya nanti.
   * Di backend: **Model** bertugas menghubungi database untuk menarik atau menyimpan data mentah.

---

## 2. Struktur Folder Proyek Backend PMI

Pola folder MCR standar industri:
```
pmi-backend/
├── src/
│   ├── controllers/
│   │   └── stok.controller.js
│   ├── routes/
│   │   └── stok.route.js
│   └── server.js
```

---

## 3. Studi Kasus PMI: Memecah Fitur Stok Darah Menjadi MCR

Mari kita buat simulasi pemisahan file untuk mengelola stok darah.

### Langkah 1: Buat File Controller (`src/controllers/stok.controller.js`)
File ini berisi koki dapur yang bertugas memasak/mengolah data:

```javascript
// src/controllers/stok.controller.js

// Simulasi database model (nanti diganti Prisma DB)
const databaseStok = [
    { gol: "A", qty: 25 },
    { gol: "O", qty: 156 }
];

// Koki 1: Mengolah data daftar stok
const dapatkanSemuaStok = (req, res) => {
    try {
        res.json({
            sukses: true,
            data: databaseStok
        });
    } catch (err) {
        res.status(500).json({ pesan: err.message });
    }
};

// Koki 2: Mengolah penambahan stok baru
const tambahStokBaru = (req, res) => {
    const { gol, qty } = req.body;
    
    if (!gol || !qty) {
        return res.status(400).json({ pesan: "Data golongan dan qty wajib diisi!" });
    }

    const dataBaru = { gol: gol.toUpperCase(), qty: parseInt(qty) };
    databaseStok.push(dataBaru);

    res.json({
        sukses: true,
        pesan: "Stok baru berhasil masuk dapur.",
        dataBaru
    });
};

// Ekspor semua fungsi koki agar bisa dipakai pelayan Route
module.exports = {
    dapatkanSemuaStok,
    tambahStokBaru
};
```

### Langkah 2: Buat File Route (`src/routes/stok.route.js`)
File ini berisi pelayan restoran yang mencocokkan alamat URL:

```javascript
// src/routes/stok.route.js
const express = require('express');
const router = express.Router();

// Impor fungsi koki (Controller) yang sudah kita buat
const stokController = require('../controllers/stok.controller');

// Pelayan mengarahkan rute GET ke koki dapatkanSemuaStok
router.get('/stok', stokController.dapatkanSemuaStok);

// Pelayan mengarahkan rute POST ke koki tambahStokBaru
router.post('/stok', stokController.tambahStokBaru);

module.exports = router;
```

### Langkah 3: Gabungkan di File Utama (`src/server.js`)
File pusat koordinasi:

```javascript
// src/server.js
const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

// Impor rute pelayan stok
const stokRouter = require('./routes/stok.route');

// Pasang rute pelayan di bawah prefix alamat "/api"
app.use('/api', stokRouter); // URL akan menjadi /api/stok

app.listen(PORT, () => {
    console.log(`Server MCR berjalan rapi di http://localhost:${PORT}`);
});
```

---

## 4. Latihan Soal Mandiri
1. Buatlah folder simulasi MCR untuk fitur **Relawan (Volunteer)**.
2. Buat file `src/controllers/relawan.controller.js` berisi fungsi `ambilRelawan` (mengembalikan nama-nama relawan).
3. Buat file `src/routes/relawan.route.js` untuk memetakan rute GET `/relawan` ke controller tersebut.
4. Hubungkan route tersebut ke berkas utama `src/server.js` di bawah prefix `/api`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// src/controllers/relawan.controller.js
const dbRelawan = ["Budi", "Siti", "Ahmad"];

const ambilRelawan = (req, res) => {
    res.json({ sukses: true, data: dbRelawan });
};

module.exports = { ambilRelawan };
```

```javascript
// src/routes/relawan.route.js
const express = require('express');
const router = express.Router();
const { ambilRelawan } = require('../controllers/relawan.controller');

router.get('/relawan', ambilRelawan);

module.exports = router;
```

```javascript
// src/server.js (Modifikasi bagian imports)
const express = require('express');
const app = express();
app.use(express.json());

const relawanRouter = require('./routes/relawan.route');
app.use('/api', relawanRouter); // Rute akses: /api/relawan

app.listen(5000, () => console.log("Server MCR Relawan Aktif"));
```
*Mengapa menggunakan express.Router()?:* Pustaka `express.Router()` bertugas membuat percabangan rute mini yang terisolasi di berkas luar. Ini mempermudah tim developer membagi tugas pengerjaan file (misalnya Programmer A mengerjakan `stok.route.js` dan Programmer B mengerjakan `relawan.route.js` secara bersamaan tanpa bentrok).
*Apa fungsi module.exports?:* Untuk membagikan fungsi atau objek di dalam berkas JavaScript saat ini agar dapat diimpor (`require`) oleh berkas JavaScript lainnya di dalam proyek kita.
