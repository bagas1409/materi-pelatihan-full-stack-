# Hari 51: Konsep Autentikasi JWT (JSON Web Token)
## Membuat Kartu Identitas Digital Saat Petugas Berhasil Login

Selamat datang di Hari 51! Hari ini kita akan mempelajari **JWT (JSON Web Token)** — sistem "kartu identitas digital" yang diberikan server backend kepada pengguna yang berhasil login.

Kemarin kita sudah belajar cara memverifikasi password dengan Bcrypt. Namun, ada masalah besar: **bagaimana server tahu bahwa request berikutnya (misal minta data stok) berasal dari orang yang sama dan sudah login?** Jawabannya adalah JWT.

---

## 1. Apa itu JWT (JSON Web Token)?

### 💡 Analogi Dunia Nyata: "Gelang Tiket Masuk Konser PMI"
Bayangkan Anda membeli tiket konser amal donor darah PMI.
* Di pintu gerbang masuk, petugas memeriksa KTP dan tiket Anda. Jika cocok, petugas memasangkan **gelang tiket** berwarna merah di pergelangan tangan Anda.
* Selama berada di dalam venue konser, Anda bebas keluar-masuk area VIP, area food court, dan area panggung utama **tanpa perlu menunjukkan KTP lagi**. Cukup tunjukkan gelang merah di tangan Anda.
* Gelang tersebut memiliki **masa berlaku** — keesokan harinya, gelang tersebut sudah tidak bisa dipakai lagi (expired / kedaluwarsa).

Di dunia web:
* **Proses login** = menunjukkan KTP dan tiket di pintu gerbang.
* **JWT Token** = gelang tiket merah yang dipasang di browser client.
* **Request ke API** = masuk ke area VIP dengan gelang di tangan.
* **Token expired** = gelang sudah tidak berlaku, harus login ulang.

---

## 2. Struktur Isi JWT Token
Token JWT berbentuk teks panjang yang terdiri dari **3 bagian** dipisahkan oleh tanda titik (`.`):

```
eyJhbGciOiJIUzI1NiJ9.eyJpZCI6IjEyMyIsImVtYWlsIjoiYWRtaW5AcG1pLmlkIn0.abc123signature
|______ HEADER ______|.__________ PAYLOAD ___________|._____ SIGNATURE _____|
```

1. **Header**: Informasi teknis algoritma enkripsi yang digunakan (biasanya `HS256`).
2. **Payload**: Isi data penting seperti `id` user, `email`, dan `role` yang disisipkan ke dalam token.
3. **Signature**: Tanda tangan digital rahasia yang dibuat menggunakan **SECRET KEY** server. Jika seseorang mencoba memalsukan isi Payload, Signature akan tidak cocok dan server langsung menolak token palsu tersebut.

---

## 3. Studi Kasus PMI: Menghasilkan Token JWT Saat Login Berhasil

Kita akan menambahkan proses pembuatan token JWT ke fungsi login yang kita buat di Hari 50.

### Langkah 1: Install Pustaka JWT
```bash
npm install jsonwebtoken
```

### Langkah 2: Siapkan Kunci Rahasia di File `.env`
```env
JWT_SECRET="kunci_rahasia_ultra_secret_pmi_lampung_2026"
JWT_EXPIRES_IN="7d"
```
*Kunci ini HARUS dirahasiakan. Siapapun yang mengetahui kunci ini bisa membuat token palsu.*

### Langkah 3: Kode Implementasi Login + JWT

```javascript
// src/controllers/auth.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Fungsi pembuatan token JWT
const buatTokenJWT = (dataUser) => {
    return jwt.sign(
        // 1. PAYLOAD: data yang disisipkan ke dalam token
        {
            id: dataUser.id,
            email: dataUser.email,
            role: dataUser.role
        },
        // 2. SECRET KEY: kunci rahasia dari .env
        process.env.JWT_SECRET,
        // 3. OPSI: masa berlaku token
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        }
    );
};

// Fungsi Login Petugas (Diperbarui dari Hari 50)
const loginPetugas = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Cari user di database
        const user = await prisma.user.findUnique({
            where: { email: email }
        });

        if (!user) {
            return res.status(401).json({ sukses: false, pesan: "Email atau Password salah!" });
        }

        // 2. Bandingkan password
        const cocok = await bcrypt.compare(password, user.password);
        if (!cocok) {
            return res.status(401).json({ sukses: false, pesan: "Email atau Password salah!" });
        }

        // 3. BUAT GELANG TOKEN JWT untuk dipakai client
        const token = buatTokenJWT(user);

        // 4. Kirim token beserta data user ke browser
        user.password = undefined; // Bersihkan password dari output
        res.json({
            sukses: true,
            pesan: "Login berhasil! Gelang token aktif.",
            token: token,
            user: user
        });

    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

module.exports = { loginPetugas };
```

---

## 4. Latihan Soal Mandiri
1. Modifikasi fungsi `daftarkanPetugasBaru` (registrasi) dari Hari 50.
2. Setelah proses registrasi berhasil menyimpan user baru ke database, langsung buatkan token JWT untuk user tersebut dan kirimkan token-nya bersamaan dalam respons JSON registrasi.
3. Dengan demikian, setelah user mendaftar, mereka langsung otomatis terlogin tanpa harus pergi ke halaman login terlebih dahulu.

---

## 5. Kunci Jawaban Soal & Penjelasan

```javascript
const daftarkanPetugasBaru = async (req, res) => {
    try {
        const { email, password, namaPetugas } = req.body;

        if (!email || !password) {
            return res.status(400).json({ sukses: false, pesan: "Email dan password wajib!" });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const petugasBaru = await prisma.user.create({
            data: {
                email,
                password: passwordHash,
                namaPetugas: namaPetugas || "Petugas UDD"
            }
        });

        // Langsung buatkan gelang token JWT setelah registrasi sukses
        const token = buatTokenJWT(petugasBaru);

        petugasBaru.password = undefined;
        res.json({
            sukses: true,
            pesan: "Registrasi berhasil & langsung login!",
            token: token,
            user: petugasBaru
        });
    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};
```
*Mengapa JWT_SECRET harus disimpan di file .env?:* Jika kunci ini bocor (misal ikut terunggah ke GitHub publik), siapapun bisa membuat token palsu yang akan dianggap sah oleh server kita, sehingga mereka bisa mengakses semua data tanpa login asli. File `.env` tidak ikut terunggah jika sudah dicantumkan di `.gitignore`.
*Mengapa masa berlaku token dibatasi (7d)?:* Jika token berlaku selamanya dan HP pengguna dicuri, pencuri bisa mengakses aplikasi tanpa batas waktu. Dengan masa berlaku terbatas, token akan kadaluarsa dan pengguna harus login ulang.
