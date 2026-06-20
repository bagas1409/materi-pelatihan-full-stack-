# Hari 42: Pengenalan Database Relasional & Hubungan SQL
## Merancang Skema Hubungan (Relasi) Antara User, UDD Cabang, dan Stok Darah

Selamat datang di Hari 42! Hari ini kita akan belajar tentang konsep dasar **Database Relasional** dan hubungan data (**SQL Relations**). 

Sebelum kita menulis kode program database asli menggunakan Prisma, kita harus paham terlebih dahulu bagaimana cara mendesain tabel database yang saling terhubung agar data kita konsisten, rapi, dan tidak tumpang tindih.

---

## 1. Apa itu Database Relasional?

### 💡 Analogi Dunia Nyata: "Kartu Keluarga & Akta Kelahiran"
Bayangkan jika kelurahan mencatat semua data penduduk dalam satu buku raksasa.
* Setiap kali mencatat anak baru, petugas harus menulis ulang nama Ayah, nama Ibu, alamat rumah, nomor HP Ayah, dan pekerjaan Ibu secara berulang-ulang di lembar akta anak tersebut.
* Jika Ayah pindah tempat tinggal atau ganti nomor HP, petugas terpaksa mencari dan mencoret ratusan berkas akta anak untuk mengubah alamat satu per satu. (Ini adalah bencana data!).
* **Solusi Relasional**:
  * Kita buat tabel khusus **`OrangTua`** (menyimpan data Ayah & Ibu sekali saja). Setiap baris diberi kode unik seperti NIK (Primary Key).
  * Kita buat tabel khusus **`Anak`**. Di dalam data anak, kita tidak perlu menulis alamat orang tua, melainkan cukup menuliskan kode NIK Ayah (Foreign Key) yang merujuk ke tabel OrangTua.
  * Jika alamat Ayah dirubah, petugas cukup merubahnya di **satu baris** tabel OrangTua saja. Data alamat semua anak otomatis ikut ter-update!

Database Relasional adalah kumpulan tabel terpisah yang saling terhubung menggunakan kunci pengait (`Primary Key` dan `Foreign Key`).

---

## 2. Tiga Jenis Hubungan Data (Relationships)
1. **One-to-One (Satu ke Satu)**:
   * *Contoh*: Satu relawan pendonor (`User`) hanya memiliki satu Kartu Anggota Digital (`Profile`).
2. **One-to-Many (Satu ke Banyak)**:
   * *Contoh*: Satu Cabang UDD PMI (misal PMI Pringsewu) bisa memiliki banyak kantong darah di tabel `StokDarah`.
3. **Many-to-Many (Banyak ke Banyak)**:
   * *Contoh*: Satu Relawan bisa mendonorkan darah ke banyak Rumah Sakit yang berbeda-beda sepanjang hidupnya, dan satu Rumah Sakit bisa menerima darah dari banyak Relawan yang berbeda-beda.

---

## 3. Studi Kasus PMI: Skema Relasi Ekosistem DonorKu

Mari kita rancang bentuk tabel database relasional untuk sistem PMI Lampung secara sederhana:

```mermaid
erDiagram
    CABANG_UDD ||--o{ STOK_DARAH : "memiliki"
    USER ||--|| PROFILE : "memiliki"
    USER ||--o{ PERMINTAAN_DARAH : "mengajukan"

    CABANG_UDD {
        string idCabang PK "Primary Key"
        string namaCabang
        string kota
    }

    STOK_DARAH {
        string idStok PK
        string golDarah
        int jumlah
        string idCabang FK "Foreign Key merujuk ke Cabang"
    }

    USER {
        string idUser PK
        string email
        string password
        string role
    }

    PROFILE {
        string idProfile PK
        string namaLengkap
        string golDarah
        string idUser FK "Foreign Key merujuk ke User"
    }
```

### Penjelasan Kunci Pengait (Keys):
*   **`PK (Primary Key)`**: Kunci utama pengenal unik baris data (seperti NIK atau nomor ID yang tidak boleh kembar).
*   **`FK (Foreign Key)`**: Kunci asing tamu yang kita tempel di tabel anak untuk menunjuk ke arah baris `PK` di tabel induk.

---

## 4. Latihan Soal Mandiri
1. Anda diminta merancang database untuk fitur **Distribusi Darah ke Rumah Sakit**.
2. Buatlah rancangan tabel database sederhana untuk:
   * Tabel **`RumahSakit`** (menyimpan `idRS` [PK], `namaRS`, `alamat`).
   * Tabel **`TransaksiKirim`** (menyimpan `idTransaksi` [PK], `golDarah`, `jumlahKantong`, `idRS` [FK]).
3. Jelaskan jenis relasi (apakah One-to-One atau One-to-Many) antara tabel `RumahSakit` dengan tabel `TransaksiKirim` beserta alasannya.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah rancangan tabel solusi yang benar:

### Desain Tabel:
*   **Tabel `RumahSakit`**:
    *   `idRS` (PK, string) $\rightarrow$ Contoh: `"RS-MITRA"`
    *   `namaRS` (string) $\rightarrow$ Contoh: `"RS Mitra Husada"`
    *   `alamat` (string) $\rightarrow$ Contoh: `"Jl. Jendral Sudirman No. 10"`
*   **Tabel `TransaksiKirim`**:
    *   `idTransaksi` (PK, string) $\rightarrow$ Contoh: `"TX-889"`
    *   `golDarah` (string) $\rightarrow$ Contoh: `"O"`
    *   `jumlahKantong` (number) $\rightarrow$ Contoh: `10`
    *   `idRS` (FK, string) $\rightarrow$ Contoh: `"RS-MITRA"` (menunjuk ke RumahSakit)

### Tipe Hubungan/Relasi:
Hubungan antara `RumahSakit` dengan `TransaksiKirim` adalah **One-to-Many** (Satu ke Banyak). 
*   **Alasan**: Satu Rumah Sakit rekanan dapat melakukan banyak transaksi pengajuan permintaan darah berkali-kali sepanjang tahun. Namun, satu lembar struk transaksi pengiriman tertentu (`idTransaksi`) hanya boleh ditujukan secara spesifik untuk satu Rumah Sakit saja.
*   **Peletakan Foreign Key**: Kunci tamu `idRS` ditaruh di dalam tabel `TransaksiKirim` (tabel anak) untuk menandai rumah sakit mana yang menjadi penerima dari pengiriman tersebut.
