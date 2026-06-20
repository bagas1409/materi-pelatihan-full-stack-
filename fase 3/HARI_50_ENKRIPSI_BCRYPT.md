# Hari 50: Enkripsi Password dengan Bcrypt
## Mencegah Kebocoran Sandi Petugas dengan Teknik Hashing Sebelum Disimpan

Selamat datang di Hari 50! Hari ini kita mencapai tonggak penting di pertengahan **Fase 3**. Kita akan mempelajari aspek keamanan terpenting dalam backend: **Enkripsi Password** menggunakan teknik **Hashing** dengan pustaka **Bcrypt**.

Di berkas latihan kemarin, kita menyimpan password admin tester berupa teks polos `"supersecurepassword123"`. Menyimpan password teks polos di database adalah **dosa besar** bagi programmer backend. Jika database UDD PMI dibobol atau diintip oleh orang dalam, seluruh sandi login pengguna akan langsung terbaca seketika. Kita akan belajar cara merubah password tersebut menjadi kode acak panjang yang tidak bisa dibaca manusia.

---

## 1. Apa itu Password Hashing?

### 💡 Analogi Dunia Nyata: "Mesin Penghancur Kertas Dokumen Rahasia"
Bayangkan Anda ingin membuang surat rahasia bertuliskan password brankas Anda: `"sandi123"`.
* **Cara Ceroboh**: Anda meremas kertas tersebut lalu membuangnya ke keranjang sampah begitu saja. Siapapun yang lewat bisa membuka remasan dan membaca password Anda. (Teks polos / Plaintext).
* **Cara Aman (Hashing)**: Anda memasukkan kertas surat tersebut ke dalam **Mesin Penghancur Kertas (Hash Function)**. Kertas dihancurkan menjadi jutaan serat halus kecil tak beraturan. Serat-serat tersebut dikumpulkan dan ditempel acak.
  * Hasilnya: Tidak ada seorang pun di dunia ini yang bisa menyusun kembali potongan serat tersebut menjadi tulisan `"sandi123"` semula (One-way hashing).
  * Bagaimana cara memverifikasi jika pemilik brankas asli datang?: Kita minta dia mengetik passwordnya lagi, kita masukkan password ketikannya ke mesin penghancur kertas yang sama, lalu kita bandingkan apakah pola serat potongan barunya persis sama dengan serat potongan yang disimpan.

---

## 2. Cara Kerja Hashing & Salt (Garam Pengacak)
Bcrypt menggunakan teknik pengacakan searah (**One-Way Hash**) ditambah dengan **Salt** (garam pengacak tambahan acak). 
Hasil hash Bcrypt akan menghasilkan teks acak sepanjang 60 karakter yang dimulai dengan `$2b$` atau `$2a$` (contoh: `$2b$10$XyZ123...`).

*   **`bcrypt.hash(passwordAsli, saltRounds)`**: Mengubah password polos menjadi potongan serat acak.
*   **`bcrypt.compare(passwordKetik, passwordHashDB)`**: Membandingkan apakah ketikan password cocok dengan hash di database (mengembalikan nilai boolean `true` atau `false`).

---

## 3. Studi Kasus PMI: Registrasi Akun Petugas PMI dengan Password Terenkripsi

Kita akan menginstal Bcrypt dan menggunakannya saat proses registrasi/pendaftaran akun petugas baru.

### Langkah 1: Install Bcrypt
Ketik di terminal backend Anda:
```bash
npm install bcrypt
```

### Langkah 2: Kode Contoh Implementasi Lengkap

```javascript
// src/controllers/auth.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');

const daftarkanPetugasBaru = async (req, res) => {
    try {
        const { email, password, namaPetugas } = req.body;

        if (!email || !password) {
            return res.status(400).json({ sukses: false, pesan: "Email dan password wajib diisi!" });
        }

        // 1. GENERATE SALT (Menentukan tingkat kerumitan pengacakan, standar 10)
        const tingkatAcak = 10;
        
        // 2. HASH PASSWORD (Merubah password polos menjadi serat acak)
        const passwordTerenkripsi = await bcrypt.hash(password, tingkatAcak);

        // 3. Simpan ke database dengan password yang sudah aman
        const petugasBaru = await prisma.user.create({
            data: {
                email: email,
                password: passwordTerenkripsi, // Password terenkripsi yang disimpan!
                namaPetugas: namaPetugas || "Petugas UDD"
            }
        });

        // Demi keamanan, jangan tampilkan password terenkripsi di layar respon JSON
        petugasBaru.password = undefined;

        res.json({
            sukses: true,
            pesan: "Registrasi petugas baru berhasil & sandi tersimpan aman.",
            data: petugasBaru
        });

    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

module.exports = {
    daftarkanPetugasBaru
};
```

---

## 4. Latihan Soal Mandiri
1. Buatlah fungsi controller bernama `loginPetugas` di file `src/controllers/auth.controller.js`.
2. Ambil input data `email` dan `password` dari `req.body`.
3. Cari user di database berdasarkan `email`. Jika email tidak ada, kembalikan status `401` dengan pesan `"Email atau Password salah!"`.
4. Jika email terdaftar, bandingkan password inputan dengan password hash di database menggunakan **`bcrypt.compare()`**.
5. Jika password tidak cocok, kembalikan status `401`. Jika cocok, kembalikan pesan sukses login.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// src/controllers/auth.controller.js (Fungsi Login)
const loginPetugas = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Cari user berdasarkan email
        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        });

        // 2. Jika user tidak ditemukan
        if (!user) {
            return res.status(401).json({ sukses: false, pesan: "Email atau Password salah!" });
        }

        // 3. Bandingkan password ketikan dengan password terenkripsi di DB
        const apakahCocok = await bcrypt.compare(password, user.password);

        if (!apakahCocok) {
            // Kita sengaja menggunakan pesan error yang sama demi mempersulit penebakan akun oleh hacker
            return res.status(401).json({ sukses: false, pesan: "Email atau Password salah!" });
        }

        // 4. Sukses Login
        user.password = undefined; // Bersihkan password dari output memori
        res.json({
            sukses: true,
            pesan: "Login Berhasil! Sesi masuk aktif.",
            petugas: user
        });

    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

module.exports = {
    daftarkanPetugasBaru,
    loginPetugas // Pastikan diekspor
};
```
*Mengapa pesan kesalahan email salah dan password salah disamakan?:* Jika kita membedakan pesannya (misal: "Email tidak terdaftar" vs "Password salah"), peretas bisa memanfaatkannya untuk memindai daftar email petugas yang aktif di sistem kita terlebih dahulu sebelum mencoba menebak passwordnya. Pesan gabungan *"Email atau Password salah"* menutup celah kebocoran informasi tersebut.
*Apa fungsi saltRounds?:* Menentukan berapa kali algoritma Bcrypt mengulang proses enkripsi. Semakin tinggi angka salt (misal 15), semakin lama waktu komputasi yang dibutuhkan komputer peretas untuk menebak password menggunakan metode brute-force, sehingga keamanan database meningkat drastis.
