# Hari 47: Operasi CRUD Prisma - Update & Delete
## Memperbarui Sisa Stok Kantong Darah & Menghapus Akun Petugas yang Keluar

Selamat datang di Hari 47! Hari ini kita akan melengkapi operasi database kita dengan mempelajari **Update** (mengubah data) dan **Delete** (menghapus data) menggunakan Prisma Client.

Dua operasi ini sangat penting untuk menangani skenario pengurangan stok kantong darah setelah rumah sakit melakukan transfusi, atau pembersihan data sampah di database.

---

## 1. Konsep Update & Delete di Prisma

*   **`prisma.namaModel.update({ where: { id: ... }, data: { ... } })`**: Mengubah isi kolom dari baris data yang cocok dengan ID tertentu.
*   **`prisma.namaModel.delete({ where: { id: ... } })`**: Menghapus baris data secara permanen dari tabel database berdasarkan ID.

### Peringatan Kritis:
Sama seperti SQL, perintah `update` dan `delete` di Prisma **wajib** disertai objek `where` (ID target). Jika Anda lupa memasang `where`, Prisma akan menolak mengeksekusi kode demi keselamatan database Anda agar tidak terjadi penghapusan/perubahan massal seluruh tabel secara tidak sengaja.

---

## 2. Studi Kasus PMI: Mengurangi Stok Darah Setelah Transfusi

Misalkan kita memiliki tabel `BloodStock` di database. Ketika ada Rumah Sakit Swasta mengambil `2 kantong` darah O, petugas admin harus memperbarui jumlah stok di database.

### Kode Contoh Lengkap:

```javascript
// src/controllers/stok.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// 1. UPDATE: Memperbarui / Mengurangi jumlah stok darah
const kurangiStokTransfusi = async (req, res) => {
    try {
        const { id } = req.params; // Ambil ID Stok dari URL
        const { jumlahKeluar } = req.body; // Jumlah darah yang dipakai RS

        if (!jumlahKeluar || jumlahKeluar <= 0) {
            return res.status(400).json({ sukses: false, pesan: "Jumlah keluar harus angka positif!" });
        }

        // Cari tahu stok saat ini terlebih dahulu
        const stokSaatIni = await prisma.bloodStock.findUnique({
            where: { id: id }
        });

        if (!stokSaatIni) {
            return res.status(404).json({ sukses: false, pesan: "Data stok darah tidak ditemukan!" });
        }

        // Hitung sisa stok (tidak boleh di bawah 0)
        const sisaStokBaru = Math.max(0, stokSaatIni.jumlah - parseInt(jumlahKeluar));

        // Jalankan perintah update ke database
        const stokTerupdate = await prisma.bloodStock.update({
            where: { id: id },
            data: {
                jumlah: sisaStokBaru
            }
        });

        res.json({
            sukses: true,
            pesan: `Stok berhasil dikurangi. Sebanyak ${jumlahKeluar} kantong keluar.`,
            dataTerbaru: stokTerupdate
        });

    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

// 2. DELETE: Menghapus data stok rusak / kedaluwarsa
const hapusStokKedaluwarsa = async (req, res) => {
    try {
        const { id } = req.params;

        // Jalankan perintah delete
        await prisma.bloodStock.delete({
            where: { id: id }
        });

        res.json({
            sukses: true,
            pesan: `Data stok dengan ID ${id} berhasil dihapus permanen karena kedaluwarsa.`
        });

    } catch (error) {
        // Jika ID tidak ditemukan, Prisma akan melempar error
        res.status(500).json({ sukses: false, pesan: "Gagal menghapus: Data tidak ditemukan atau sudah terhapus." });
    }
};

module.exports = {
    kurangiStokTransfusi,
    hapusStokKedaluwarsa
};
```

---

## 3. Latihan Soal Mandiri
1. Buatlah fungsi controller bernama `ubahStatusScreening` di file `src/controllers/relawan.controller.js`.
2. Fungsi ini bertugas memperbarui status screening relawan (`apakahLolosScreening`) di tabel `Volunteer` menjadi `false` berdasarkan `id` relawan yang dikirim melalui parameter URL `/api/relawan/status/:id`.
3. Kembalikan respons data relawan yang berhasil diperbarui statusnya tersebut dalam format JSON.

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// Tambahan fungsi di src/controllers/relawan.controller.js
const ubahStatusScreening = async (req, res) => {
    try {
        const idRelawan = req.params.id;

        // Update status screening relawan menjadi false
        const relawanTerupdate = await prisma.volunteer.update({
            where: {
                id: idRelawan
            },
            data: {
                apakahLolosScreening: false
            }
        });

        res.json({
            sukses: true,
            pesan: `Status screening untuk relawan ${relawanTerupdate.nama} berhasil diubah menjadi GAGAL/TIDAK LOLOS.`,
            data: relawanTerupdate
        });
    } catch (error) {
        res.status(500).json({
            sukses: false,
            pesan: "Gagal memperbarui status: Relawan tidak terdaftar."
        });
    }
};

module.exports = {
    // ...ekspor fungsi lainnya
    ubahStatusScreening
};
```
*Mengapa operasi delete berbahaya di dunia medis?:* Menghapus data secara permanen (`Hard Delete`) sangat dihindari untuk data rekam medis pasien atau riwayat donor karena mengakibatkan hilangnya jejak sejarah audit.
*Alternatif Soft Delete:* Biasanya industri menggunakan teknik **Soft Delete** — alih-alih memanggil `prisma.volunteer.delete()`, kita cukup memanggil `prisma.volunteer.update()` untuk mengubah kolom status boolean `apakahAktif` menjadi `false`. Data tetap aman tersimpan di database namun disembunyikan dari layar aplikasi.
