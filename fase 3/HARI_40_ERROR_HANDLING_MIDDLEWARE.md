# Hari 40: Error Handling Middleware di Express
## Menangkap Error Server Secara Sentral Agar Aplikasi Tidak Hang Mati Total

Selamat datang di Hari 40! Hari ini kita akan mempelajari **Error Handling Middleware (Middleware Penanganan Kesalahan)**. 

Di backend, jika terjadi kesalahan logika program (seperti salah mengetik variabel, gagal membaca database, dll), NodeJS akan langsung mematikan aplikasi seketika. Akibatnya, server mati, dan semua pengguna tidak bisa lagi mengakses web PMI. Kita akan belajar membuat "jaring pengaman" otomatis yang menangkap semua error tersebut dan melaporkannya secara rapi tanpa mematikan server.

---

## 1. Apa itu Error Handling Middleware?

### 💡 Analogi Dunia Nyata: "Dokter UGD Siaga di Rumah Sakit"
Bayangkan di sebuah rumah sakit, setiap dokter spesialis sedang sibuk melayani pasien di mejanya masing-masing.
* **Tanpa UGD Siaga (Tanpa Error Handling)**: Jika tiba-tiba ada pasien pingsan di lorong atau dokter melakukan kesalahan penanganan medis, seluruh rumah sakit panik, menutup pintu gerbang, dan membubarkan diri. Rumah sakit langsung gulung tikar.
* **Dengan UGD Siaga (Dengan Error Handling)**: Ketika ada dokter yang mengalami kegagalan menangani pasien atau mendeteksi kondisi darurat, pasien tersebut langsung dikirim ke pintu darurat **Unit Gawat Darurat (UGD)** yang dijaga oleh dokter spesialis siaga 24 jam. UGD menangani masalah tersebut dengan tenang, dan pelayanan klinik di meja-meja dokter lainnya tetap berjalan lancar seperti biasa.

Di Express, UGD Siaga ini adalah **Error Handling Middleware**. Ia dipasang di baris paling bawah kode server kita, siap menangkap semua lemparan error dari rute manapun.

---

## 2. Struktur Spesifik Middleware Error
Berbeda dengan middleware biasa yang memiliki 3 argumen, middleware error wajib memiliki **4 argumen**: `(err, req, res, next)`. Kehadiran parameter `err` di baris pertama memberi tahu Express bahwa fungsi ini adalah jaring penyelamat error.

```javascript
app.use((err, req, res, next) => {
    console.error(err.stack); // Cetak detail error di terminal server
    res.status(500).json({
        sukses: false,
        pesan: "Terjadi kesalahan internal pada server kami!"
    });
});
```

---

## 3. Studi Kasus PMI: Simulasi Error Database Stok Hang

Mari kita buat server Express yang sengaja memicu error (misal program mencoba membaca file stok yang tidak ada) lalu ditangkap oleh jaring pengaman error.

### Kode Contoh Lengkap:

```javascript
// server_error.js
const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

// Rute simulasi pemanggilan data stok darah dari sensor kulkas
app.get('/api/stok-kulkas', (req, res, next) => {
    try {
        const sensorAktif = false;
        
        if (!sensorAktif) {
            // Sengaja membuat error manual (Lempar Error)
            throw new Error("Sensor Kulkas Darah A offline atau mati daya!");
        }

        res.json({ suhu: "4.2C" });

    } catch (errorDitemukan) {
        // next(errorDitemukan) bertugas melempar error keluar ke UGD Pusat di bawah
        next(errorDitemukan); 
    }
});

// === MIDDLEWARE PENYELAMAT ERROR (UGD PUSAT) ===
// Wajib diletakkan di paling bawah, setelah semua rute app.get / app.post dideklarasikan
app.use((err, req, res, next) => {
    console.log("🚨 UGD SERVER: Menangkap error masuk!");
    console.log("Detail Error:", err.message);

    // Kirim status 500 (Internal Server Error) ke browser client
    res.status(500).json({
        sukses: false,
        kategori: "INTERNAL_SERVER_ERROR",
        pesan: err.message || "Terjadi kesalahan tak terduga pada sistem backend."
    });
});

app.listen(PORT, () => {
    console.log(`Server Deteksi Error aktif di http://localhost:${PORT}`);
});
```

---

## 4. Latihan Soal Mandiri
1. Buatlah file server bernama `server_rs_error.js`.
2. Sediakan rute GET `/api/pasien/:id`.
3. Jika parameter `:id` berisi angka genap, kirimkan data pasien sukses.
4. Jika parameter `:id` berisi angka ganjil, lempar error menggunakan `throw new Error("ID Pasien Ganjil dilarang diakses oleh sistem keamanan!")`.
5. Buatlah Error Handling Middleware berkaki 4 di paling bawah untuk menangkap error tersebut dan melaporkannya dalam format JSON status `500`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// server_rs_error.js
const express = require('express');
const app = express();
const PORT = 5000;

app.get('/api/pasien/:id', (req, res, next) => {
    try {
        const idPasien = parseInt(req.params.id);

        if (idPasien % 2 !== 0) {
            throw new Error("ID Pasien Ganjil dilarang diakses oleh sistem keamanan!");
        }

        res.json({ id: idPasien, nama: "Budi Santoso", status: "Sehat" });
    } catch (err) {
        next(err); // Kirim ke UGD di bawah
    }
});

// UGD Penyelamat Error
app.use((err, req, res, next) => {
    console.error("LOG ERROR:", err.message);
    res.status(500).json({
        statusError: true,
        pesanKesalahan: err.message
    });
});

app.listen(PORT, () => console.log("Server aktif di port 5000"));
```
*Mengapa next(err) harus dipanggil?:* Di dalam blok `catch`, memanggil `next(err)` dengan menyisipkan argumen error adalah perintah wajib bagi Express untuk menghentikan alur rute biasa dan langsung melompat ke fungsi middleware penanganan error berkaki 4 di bawahnya.
*Apa fungsi res.status(500)?:* Angka `500` adalah status kode HTTP standar untuk "Internal Server Error" (Kesalahan Internal Server). Ini memberi tahu sistem frontend (React) bahwa permintaan gagal karena server mengalami kendala teknis internal, bukan karena kesalahan ketik URL (404) atau data kosong.
