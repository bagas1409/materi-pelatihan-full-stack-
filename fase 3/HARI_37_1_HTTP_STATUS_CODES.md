# Hari 37.1: REST API & Bahasa Protokol HTTP
## Memahami Arti Kode Status Respon HTTP (200, 201, 400, 401, 403, 404, 500)

Selamat datang di Hari 37.1! Ini adalah materi tambahan penting untuk menguasai komunikasi REST API backend secara profesional.

Saat Anda membangun server backend Express, server Anda bertugas memberikan jawaban (respon) kepada client (seperti website React atau mobile app HP). Jawaban tersebut tidak boleh sekadar berupa teks bebas biasa. HTTP memiliki standar angka pengenal internasional yang dinamakan **HTTP Status Codes** (Kode Status HTTP) untuk memberi tahu client secara instan apakah request mereka sukses, ditolak, atau mengalami error di database.

---

## 1. Lima Golongan Besar Kode Status HTTP

### 💡 Analogi Dunia Nyata: "Isyarat Bendera Petugas Jalur Kereta Api"
Bayangkan Anda adalah masinis kereta api yang melintasi stasiun PMI. Petugas stasiun berdiri di pinggir rel melambaikan bendera warna-warni:
*   **Golongan `2xx` (Bendera Hijau - Sukses)**: Kereta boleh jalan terus, misi Anda berhasil diselesaikan dengan baik.
*   **Golongan `3xx` (Bendera Kuning - Pengalihan/Redirect)**: Jalur rel di depan sedang diperbaiki, silakan berbelok ke rute rel sebelah kanan.
*   **Golongan `4xx` (Bendera Merah - Kesalahan Client)**: Anda (masinis) melanggar batas kecepatan atau masuk ke jalur tanpa membawa surat izin melintas resmi.
*   **Golongan `5xx` (Bendera Hitam - Kesalahan Server)**: Tanah longsor menimbun stasiun di depan. Masalah bukan karena Anda, melainkan karena stasiunnya hancur.

---

## 2. Kode Status Paling Sering Digunakan di API DonorKu

Berikut adalah status penting beserta skenario penggunaannya di sistem PMI:

### 🟢 Sukses (2xx)
*   **`200 OK`**: Request sukses memuat data.
    *   *Studi Kasus*: Relawan meminta daftar stok darah (`GET /api/stocks`), server mengembalikan data stok.
*   **`201 Created`**: Request sukses dan berhasil membuat data baru di database.
    *   *Studi Kasus*: Relawan mendaftarkan akun baru (`POST /api/register`), akun berhasil disimpan ke DB.

### 🔴 Kesalahan Client (4xx)
*   **`400 Bad Request`**: Format data yang dikirim client salah atau tidak lengkap.
    *   *Studi Kasus*: Client mengirim form donor tanpa mengisi kolom golongan darah.
*   **`401 Unauthorized`**: Client belum masuk (login) atau tidak memiliki token identitas digital JWT.
    *   *Studi Kasus*: Pengguna mencoba mengakses menu edit stok tanpa login.
*   **`403 Forbidden`**: Client sudah login, tapi tidak memiliki hak akses/otoritas (role) ke rute tersebut.
    *   *Studi Kasus*: Relawan biasa mencoba mengakses menu admin untuk menghapus akun orang lain.
*   **`404 Not Found`**: Alamat URL rute salah, atau data yang dicari di database tidak ditemukan.
    *   *Studi Kasus*: Mencari data event dengan nomor ID yang tidak terdaftar di database.

### 💥 Kesalahan Server (5xx)
*   **`500 Internal Server Error`**: Database padam atau ada bug kode program di dalam server backend Node.js kita.
    *   *Studi Kasus*: Server gagal melakukan koneksi ke database PostgreSQL karena mati lampu di server database.

---

## 3. Studi Kasus Kode Express: Mengirim Respon HTTP yang Tepat

```javascript
// Contoh Controller Pendaftaran Donor Darah
app.post('/api/donor', (req, res) => {
    const { nama, golonganDarah } = req.body;

    // 1. Validasi Bad Request (400)
    if (!nama || !golonganDarah) {
        return res.status(400).json({
            sukses: false,
            pesan: "Gagal: Kolom nama dan golongan darah wajib diisi!"
        });
    }

    try {
        // Simulasi simpan ke database...
        const donorBaru = { id: 12, nama, golonganDarah };

        // 2. Respon Sukses Created (201)
        res.status(201).json({
            sukses: true,
            data: donorBaru
        });

    } catch (err) {
        // 3. Respon Internal Server Error (500)
        res.status(500).json({
            sukses: false,
            pesan: "Terjadi kesalahan internal pada database server kami."
        });
    }
});
```

---

## 4. Latihan Soal Mandiri
1. Analisis perbedaan mendasar antara kode respon `401 Unauthorized` dan `403 Forbidden` dalam sistem keamanan API berbasis hak akses (Role-Based Access Control) pada aplikasi PMI.
2. Jika ada bug penulisan kode JavaScript di controller Anda (misal mencoba memanggil variabel undefined `console.log(x)`), status HTTP manakah yang paling pas dikirimkan ke client? Jelaskan alasannya.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban 1: Perbedaan 401 vs 403
*   **`401 Unauthorized` (Belum Terverifikasi/Belum Login)**: Server berkata: *"Saya tidak tahu Anda siapa karena Anda tidak menyertakan tanda pengenal JWT"*. Kuncinya adalah identitas belum terbukti. Solusinya: Relawan harus login terlebih dahulu.
*   **`403 Forbidden` (Akses Ditolak/Tidak Berhak)**: Server berkata: *"Saya tahu persis Anda adalah Budi (Relawan), tetapi rute edit database ini hanya boleh diakses oleh Admin. Anda tidak berhak masuk ke sini"*. Identitas sudah terbukti, namun hak aksesnya tidak mencukupi.

### Jawaban 2: Penanganan Bug Kode
*   Status yang paling pas adalah **`500 Internal Server Error`**.
*   **Alasan**: Bug penulisan kode atau kegagalan koneksi database merupakan murni kelalaian dari sisi program internal server kita (*server-side issue*). Client mengirim data dengan format yang sudah benar, namun mesin kita yang gagal memprosesnya. Mengirimkan status `500` memberi tahu pengembang frontend untuk melacak file log error server karena ada kesalahan di sistem backend.
