# Hari 42.1: Pemilihan Database - SQL vs NoSQL
## Mengapa PostgreSQL / MySQL Lebih Cocok untuk Data Medis PMI Dibanding MongoDB

Selamat datang di Hari 42.1! Ini adalah materi tambahan penting untuk memperkuat wawasan arsitektur penyimpanan data Anda.

Sebelum kita menulis skema database menggunakan Prisma ORM, ada keputusan besar yang harus diambil di setiap proyek baru: *Jenis database apa yang sebaiknya kita gunakan? Apakah database relasional SQL (seperti PostgreSQL, MySQL) atau database dokumen NoSQL (seperti MongoDB)?* Mari kita pelajari mengapa untuk data medis PMI, SQL adalah pilihan mutlak yang tidak bisa ditawar.

---

## 1. Perbedaan Paradigma Penyimpanan Data

### 💡 Analogi Dunia Nyata: "Lemari Laci Obat vs Keranjang Belanja Plastik"
*   **SQL Database (Lemari Laci Obat Bersekat Ketat)**: Setiap laci diberi label kayu permanen (Nama, Tipe Data, Ukuran).
    *   Laci "Usia" hanya boleh diisi angka. Laci "Golongan Darah" hanya boleh diisi huruf `A`, `B`, `AB`, atau `O`. Anda tidak boleh melempar sembarang barang masuk. Jika ada data yang tidak rapi, pintu laci akan menolak ditutup secara paksa. Hal ini menjamin kerapian tingkat tinggi (**Skema Kaku / Strict Schema**).
*   **NoSQL Database (Keranjang Belanja Plastik Luwes)**: Keranjang belanja bebas diisi apa saja secara instan.
    *   Di dalam keranjang, Anda boleh menaruh baju, buah, hingga struk belanja bercampur baur. Satu dokumen relawan boleh memiliki kolom "berat_badan", relawan kedua boleh tidak memiliki kolom tersebut sama sekali tanpa aturan paksa (**Skema Bebas / Schemaless**).

---

## 2. Mengapa Data Medis PMI Wajib Menggunakan SQL?

Data PMI (stok darah, data riwayat medis relawan, transaksi distribusi rumah sakit) memiliki tiga karakteristik krusial:

### A. Integritas Data Tinggi (ACID Properties)
Di database SQL, ada hukum **ACID** (Atomicity, Consistency, Isolation, Durability) yang menjamin keandalan transaksi database.
*   *Studi Kasus*: Ketika terjadi pengeluaran 1 kantong darah golongan O untuk Rumah Sakit Cipto, ada dua aksi yang wajib terjadi secara bersamaan:
    1.  Tabel `BloodStock` golongan O dikurangi 1 kantong.
    2.  Tabel `StockTransaction` mencatat log pengeluaran 1 kantong.
*   Di database SQL, jika langkah kedua gagal (misal server database mati mendadak saat menulis log), langkah pertama otomatis dibatalkan (**Rollback**). Angka stok tidak jadi berkurang. Di NoSQL, sinkronisasi ganda ini sangat rawan bocor/selisih data.

### B. Hubungan Relasi yang Erat (Foreign Key)
Data PMI Lampung terikat erat satu sama lain:
*   Satu `User` (Relawan) memiliki banyak `DonorHistory` (Riwayat Donor).
*   Setiap `DonorHistory` wajib merujuk ke ID `Region` (Cabang UDD tempat donor) yang valid.
*   Database SQL melarang penghapusan data wilayah jika masih ada relawan aktif yang terdaftar di wilayah tersebut (**Foreign Key Constraint**). Hal ini mencegah adanya "data yatim piatu" tanpa identitas yang merusak laporan bulanan.

---

## 3. Perbandingan Struktur Tabel SQL vs Dokumen NoSQL

### Representasi SQL (Tabel Terstruktur Rapi):
Tabel `User` terikat relasi relasional ke tabel `Region` lewat kolom `regionId`.

```sql
-- Tabel User
id  | nama          | email           | regionId
------------------------------------------------
1   | Budi Santoso  | budi@gmail.com  | REG-105

-- Tabel Region
id      | namaCabang
-----------------------------------
REG-105 | UDD PMI Kota Bandar Lampung
```

### Representasi NoSQL (Dokumen JSON Bebas):
Seluruh data dimasukkan menumpuk ke satu dokumen besar.

```json
{
  "_id": "64bf288e",
  "nama": "Budi Santoso",
  "email": "budi@gmail.com",
  "lokasi_cabang": {
    "nama": "UDD PMI Kota Bandar Lampung",
    "alamat": "Jl. Sam Ratulangi"
  }
}
```

---

## 4. Latihan Soal Mandiri
1. Berdasarkan penjelasan sifat ACID di atas, jelaskan apa konsekuensi medis bagi stok logistik darah di UDD PMI jika server database kita mengalami selisih data akibat tidak menerapkan sistem transaksi relasional (rollback).
2. Sebutkan satu skenario proyek aplikasi lain di mana database NoSQL (seperti MongoDB) justru lebih unggul dibanding database SQL.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban 1: Bahaya Selisih Data Medis
Jika sistem database tidak mendukung rollback transaksi yang aman (ACID):
*   Skenario: Petugas menyetujui pengeluaran 5 kantong darah golongan B untuk pasien darurat di Rumah Sakit A. Server mengurangi angka stok di database. Namun, proses pencatatan log transaksi pengeluaran gagal akibat kendala memori.
*   Akibat: Angka persediaan berkurang di sistem, tetapi tidak ada catatan bukti fisik ke mana 5 kantong tersebut dikirim. UDD akan dituduh mengalami kebocoran logistik, korupsi persediaan, atau perdagangan organ ilegal karena data keluar tidak seimbang dengan laporan transaksi riil. SQL mencegah hal ini dengan membatalkan seluruh proses jika ada satu sub-transaksi yang gagal.

### Jawaban 2: Keunggulan NoSQL
NoSQL sangat unggul pada aplikasi **Real-time Chatting** (seperti WhatsApp) atau **Media Sosial (Feed & Komentar)**.
*   **Alasan**: Struktur komentar pengguna di media sosial sangat bebas dan dinamis (ada komentar berupa teks polos, ada yang menyisipkan gambar, video, lokasi, jajak pendapat, dll). NoSQL memudahkan penyimpanan konten tanpa perlu repot mengubah struktur tabel database pusat setiap kali ada format media baru. Selain itu, NoSQL memiliki kecepatan tulis (*Write Speed*) yang luar biasa cepat untuk menampung miliaran postingan status per detik.
