# Hari 79: Konfigurasi EAS CLI & Kredensial Keystore Android
## Mempersiapkan Akun Cloud Expo & Sertifikat Tanda Tangan Elektronik Rilis Aplikasi

Selamat datang di Hari 79! Hari ini kita akan mempelajari tentang **EAS (Expo Application Services)** dan **Keystore Android** — gerbang terakhir pembuatan file APK.

Sebelum sebuah aplikasi diizinkan terinstal di handphone fisik manapun di dunia, sistem keamanan Google Android mewajibkan file aplikasi tersebut **ditandatangani secara elektronik (Signed APK)** menggunakan sertifikat keamanan rahasia bernama **Keystore**. Hari ini kita akan belajar cara menyetel koneksi ke cloud Expo dan menghasilkan sertifikat tersebut secara otomatis.

---

## 1. Apa itu EAS dan Keystore?

### 💡 Analogi Dunia Nyata: "Stempel Segel Lilin & Tanda Tangan Notaris PMI"
Bayangkan Anda ingin mengirimkan kotak peti kayu berisi berkas laporan donor rahasia (File APK Aplikasi) ke kantor gubernur.
*   Jika Anda mengirimkan kotak peti polos tanpa segel apapun $\rightarrow$ Satpam gerbang gubernur akan langsung menolak dan membakarnya karena curiga itu berisi barang selundupan berbahaya (Android menolak menginstal APK tidak dikenal).
*   **Keystore**: Adalah **cincin stempel segel lilin merah** milik Anda pribadi. Anda memanaskan lilin, meneteskannya di sela tutup peti, lalu menekan cincin berukir lambang PMI Lampung di atasnya. Segel ini membuktikan bahwa isi peti 100% asli buatan PMI Lampung dan tidak pernah dibongkar di tengah jalan oleh begal peretas.
*   **EAS CLI**: Adalah **perusahaan ekspedisi kontainer raksasa** yang memiliki mesin press hidrolik besar. Anda mengirimkan kayu mentah ke mereka, dan mereka merakitnya menjadi peti rapi yang sudah disegel lilin menggunakan komputer super-cepat di awan (Cloud Build).

---

## 2. Langkah Konfigurasi EAS Terpusat (Di Komputer Anda)

Untuk menghubungkan komputer Anda ke cloud Expo Build, ikuti langkah-langkah berikut secara terstruktur:

### Langkah 1: Instalasi Tools EAS CLI
Ketik di terminal komputer Anda secara global:
```bash
npm install -g eas-cli
```

### Langkah 2: Membuat Akun & Login
Jika belum memiliki akun, daftar gratis di website [expo.dev](https://expo.dev). Setelah terdaftar, jalankan login di terminal:
```bash
eas login
```
*Masukkan email dan password akun Expo Anda.*

### Langkah 3: Inisialisasi Berkas EAS Config
Jalankan perintah ini di root folder proyek mobile Anda:
```bash
eas build:configure
```
*Perintah ini otomatis membuat file baru bernama `eas.json` di proyek Anda yang mengatur profil kompilasi rilis.*

---

## 3. Struktur Berkas `eas.json` Hasil Konfigurasi

```json
{
  "cli": {
    "version": ">= 9.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {
      "android": {
        "buildType": "apk" // Mengubah tipe keluaran dari bundle AAB menjadi APK instalan langsung
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

---

## 4. Latihan Soal Mandiri
1. Perhatikan bagian `"production"` di dalam file `eas.json` di atas.
2. Secara default, Expo merilis output kompilasi rilis berbentuk **`aab` (Android App Bundle)** untuk diunggah ke Google Play Store.
3. Sebutkan kelebihan format berkas `.aab` dibanding format `.apk` biasa dalam hal ukuran penyimpanan memori HP saat relawan mendownload aplikasi kita dari Play Store.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Perbedaan Utama AAB vs APK:
1.  **Format APK (Android Package)**: Berisi seluruh aset visual, pustaka gambar, dan kode mesin untuk segala macam model jenis prosesor HP di dunia (ARM, ARM64, x86) digabung dalam satu berkas gendut. Jika relawan mendownload APK, HP mereka mendownload berkas besar yang 60% isinya tidak terpakai oleh jenis layar HP mereka.
2.  **Format AAB (Android App Bundle)**: Adalah format pintar "pecahan modul". Saat kita mengunggah file `.aab` ke Google Play Store, server Google akan membongkar file tersebut. Ketika ada pengguna HP murah dengan prosesor tipe lama mendownload aplikasi, Google Play Store **hanya merakit dan mengirimkan modul kode yang cocok** khusus untuk HP itu saja.
3.  **Dampaknya**: Ukuran download aplikasi di HP relawan bisa menyusut hingga **50% lebih hemat kuota internet** dibanding mendownload file APK utuh. Namun, file AAB **tidak bisa diinstal secara offline** langsung lewat kabel data / WhatsApp, melainkan harus lewat Play Store. Oleh karena itu, untuk kebutuhan pengujian instalasi cepat, kita mengubah target output kompilasi di `eas.json` ke format `"buildType": "apk"`.
