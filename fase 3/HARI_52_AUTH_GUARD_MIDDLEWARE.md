# Hari 52: Middleware Proteksi Rute JWT (Auth Guard)
## Memblokir Akses API Stok Darah Jika Client Tidak Menyertakan Token Sah

Selamat datang di Hari 52! Kemarin kita sudah belajar membuat "gelang tiket" JWT saat login. Hari ini kita akan membuat **"Satpam Pemeriksa Gelang"** — sebuah Middleware Auth Guard yang bertugas memeriksa apakah setiap request yang masuk ke rute API sensitif membawa gelang token JWT yang sah.

---

## 1. Apa itu Auth Guard Middleware?

### 💡 Analogi Dunia Nyata: "Satpam VIP di Lorong Rahasia Gudang Darah"
Kemarin Anda sudah mendapat gelang tiket merah (JWT Token) di gerbang konser.
* Sekarang Anda ingin masuk ke **area VIP gudang darah** untuk mengambil data stok rahasia.
* Di depan pintu gudang, ada satpam berkacamata hitam (Auth Guard Middleware) yang memegang **detektor gelang laser**.
  * Jika Anda memiliki gelang merah asli $\rightarrow$ Pintu terbuka, Anda dipersilakan masuk.
  * Jika gelang Anda palsu (token dipalsukan) $\rightarrow$ Alarm berbunyi, pintu terkunci, Anda diusir keluar.
  * Jika Anda tidak membawa gelang sama sekali $\rightarrow$ *"Maaf, Anda harus login dulu."*
  * Jika gelang sudah kedaluwarsa (expired) $\rightarrow$ *"Gelang Anda sudah tidak berlaku. Silakan login ulang."*

---

## 2. Di Mana Token JWT Dikirimkan Client?
Standar industri: Token disisipkan di dalam **Header HTTP** bernama `Authorization` dengan format:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJpZCI6...
```

Kata **`Bearer`** (artinya "Pembawa") diikuti spasi, lalu teks token JWT. Middleware kita akan membaca header ini, memisahkan kata `Bearer` dari token, lalu memverifikasinya.

---

## 3. Studi Kasus PMI: Membangun Middleware Auth Guard

### Kode Contoh Lengkap:

```javascript
// src/middleware/authGuard.js
const jwt = require('jsonwebtoken');

const authGuard = (req, res, next) => {
    try {
        // 1. Ambil header Authorization dari request
        const headerAuth = req.headers.authorization;

        // 2. Cek apakah header ada dan diawali dengan "Bearer "
        if (!headerAuth || !headerAuth.startsWith('Bearer ')) {
            return res.status(401).json({
                sukses: false,
                pesan: "Akses Ditolak: Anda belum login. Silakan login terlebih dahulu."
            });
        }

        // 3. Pisahkan kata "Bearer" dari token murninya
        //    "Bearer eyJhbGci..." → split di spasi → ["Bearer", "eyJhbGci..."] → ambil indeks [1]
        const tokenMurni = headerAuth.split(' ')[1];

        // 4. Verifikasi keaslian token menggunakan kunci rahasia
        const dataTerurai = jwt.verify(tokenMurni, process.env.JWT_SECRET);

        // 5. Sisipkan data identitas user ke dalam objek req untuk digunakan controller
        req.user = dataTerurai;

        // 6. Izinkan request melanjutkan perjalanan ke rute berikutnya
        next();

    } catch (error) {
        // jwt.verify akan melempar error jika token palsu atau kedaluwarsa
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                sukses: false,
                pesan: "Sesi login Anda telah kedaluwarsa. Silakan login ulang."
            });
        }

        return res.status(401).json({
            sukses: false,
            pesan: "Token tidak valid atau telah dimanipulasi."
        });
    }
};

module.exports = authGuard;
```

### Cara Memasang Auth Guard di Rute Sensitif:

```javascript
// src/routes/stok.route.js
const express = require('express');
const router = express.Router();
const authGuard = require('../middleware/authGuard');
const stokController = require('../controllers/stok.controller');

// Rute ini DILINDUNGI oleh authGuard — hanya bisa diakses jika membawa token JWT
router.get('/stok', authGuard, stokController.dapatkanSemuaStok);
router.post('/stok', authGuard, stokController.tambahStokBaru);

module.exports = router;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah rute GET baru `/api/profil-saya` yang dilindungi oleh `authGuard`.
2. Di dalam controller rute tersebut, baca data `req.user` (yang diisi oleh middleware auth guard) lalu kembalikan sebagai respons JSON.
3. Uji coba menggunakan Postman: kirim request GET tanpa header Authorization — pastikan mendapat status 401. Lalu kirim request GET dengan header `Authorization: Bearer [token_login_anda]` — pastikan data profil muncul.

---

## 5. Kunci Jawaban Soal & Penjelasan

```javascript
// src/controllers/user.controller.js
const profilSaya = (req, res) => {
    // req.user sudah diisi oleh authGuard middleware
    res.json({
        sukses: true,
        pesan: "Data identitas dari gelang token JWT Anda:",
        profil: {
            id: req.user.id,
            email: req.user.email,
            role: req.user.role
        }
    });
};

module.exports = { profilSaya };
```

```javascript
// src/routes/user.route.js
const express = require('express');
const router = express.Router();
const authGuard = require('../middleware/authGuard');
const { profilSaya } = require('../controllers/user.controller');

router.get('/profil-saya', authGuard, profilSaya);

module.exports = router;
```
*Mengapa data user yang tersimpan di req.user tidak mengandung password?:* Karena saat kita membuat token JWT di Hari 51, kita hanya menyisipkan `id`, `email`, dan `role` ke dalam payload token. Password tidak pernah dimasukkan ke dalam JWT sehingga meskipun token dibaca oleh pihak ketiga, password tetap aman.
*Mengapa pengecekan 'Bearer ' di awal header penting?:* Standar HTTP mensyaratkan format `Bearer [token]`. Tanpa pengecekan ini, jika client mengirimkan format yang salah (misal hanya token tanpa kata "Bearer"), fungsi `split(' ')[1]` akan gagal membaca nilai yang benar dan server bisa crash.
