# Hari 80: Ekspor Aplikasi Menjadi Standalone APK
## Menjalankan Perintah Kompilasi Awan (Cloud Build) Untuk Menghasilkan File Instalan `donorku.apk`

Selamat datang di Hari 80! Hari ini adalah **hari penutupan Fase 4 (Mobile App dengan React Native)**. 

Setelah melewati rangkaian panjang perancangan antarmuka, peta GPS, sensor, validasi, dan setel akun rilis, hari ini kita akan memicu perintah eksekusi akhir untuk mengemas seluruh kode kita menjadi satu berkas mentah siap instal: **`donorku.apk`**.

---

## 1. Proses Kompilasi di Awan (Cloud Build)

### 💡 Analogi Dunia Nyata: "Memesan Kue Ulang Tahun di Dapur Pabrik Roti Besar"
Kompilasi kode program mobile menjadi biner HP membutuhkan spesifikasi komputer server yang sangat tinggi dan berat (memakan kapasitas RAM hingga 16GB dan prosesor multi-core).
*   **Kompilasi Lokal (Panggang Kue Sendiri)**: Anda terpaksa membeli oven raksasa seharga 20 juta (Membeli laptop high-end), menginstal SDK Android seberat 40GB, dan membiarkan kipas komputer Anda berputar kencang berisik selama 1 jam sampai laptop Anda membeku lambat.
*   **Kompilasi Cloud EAS (Memesan di Pabrik)**: Anda menekan tombol di terminal laptop Anda untuk mengirimkan resep adonan kue (Kode teks JavaScript Anda) ke server cloud Expo di San Francisco.
*   Server super-komputer milik Expo akan memanggang kue tersebut di awan. Laptop Anda tetap dingin dan bebas dipakai mengetik hal lain. Setelah 10 menit, Expo mengirimkan tautan download: *"Kue APK Anda sudah matang, silakan unduh berkasnya!"*

---

## 2. Langkah Memicu Perintah Build APK

Buka terminal di root folder proyek mobile Anda, pastikan Anda sudah login ke akun Expo, lalu ketik perintah sakti berikut:

```bash
eas build --platform android --profile production
```

### Apa yang Terjadi Setelah Tombol Enter Ditekan?

1.  **Mengunggah Proyek**: EAS CLI mengunggah berkas kode program Anda (tanpa menyertakan folder `node_modules` yang berat).
2.  **Menghasilkan Keystore Baru**: Jika ini adalah build pertama, EAS akan bertanya di terminal:
    *   *`Generate a new Android Keystore?`* $\rightarrow$ **Ketik `Y` (Yes) dan tekan Enter**.
    *   EAS akan otomatis membuat sertifikat segel elektronik rahasia Anda di cloud Expo secara aman. Anda tidak perlu khawatir kehilangan file sertifikat tersebut.
3.  **Antrean Kompilasi (Queue)**: Server cloud Expo akan memasukkan proyek Anda ke antrean mesin build virtual Android.
4.  **Proses Merakit (Building)**: Mesin virtual menginstal library, menguji kode, dan mengemasnya ke format APK. Proses ini biasanya memakan waktu **5 s.d 15 menit** tergantung tingkat antrean server.
5.  **Tautan Download APK**: Setelah sukses, terminal Anda akan memunculkan tautan URL download berwarna hijau. Anda juga bisa melihat daftar riwayat build Anda di dashboard web [expo.dev](https://expo.dev).

---

## 3. Cara Menginstal APK di Handphone Fisik Anda

1.  Salin tautan download APK dari terminal, lalu buka di browser handphone Anda.
2.  Unduh file `donorku.apk` tersebut (biasanya berukuran sekitar 20 s.d 30 Megabyte).
3.  Buka file unduhan tersebut di HP. Sistem Android akan memunculkan peringatan keamanan:
    *   *`Install unknown app?`* (Instal aplikasi dari sumber tidak dikenal?).
    *   Pilih opsi **`Allow` (Izinkan)** atau **`Install Anyway` (Tetap Instal)**.
    *   Peringatan ini muncul karena aplikasi kita belum diunggah secara resmi ke toko Google Play Store, namun 100% aman diinstal di HP Anda sendiri maupun HP relawan lain untuk diuji coba secara langsung.
4.  Logo **DonorKu** merah PMI akan muncul di beranda HP Anda. Klik ikon tersebut, splash screen merah akan menyambut Anda, dan aplikasi mobile DonorKu resmi berjalan native di genggaman tangan Anda!

---

## 4. Latihan Soal Mandiri
1. Selamat! Anda telah menyelesaikan seluruh rangkaian Fase 4.
2. Tuliskan ringkasan 3 poin penting yang Anda pelajari sepanjang 20 hari di Fase 4 ini tentang bagaimana cara membangun aplikasi mobile native yang berkinerja tinggi, aman, dan responsif.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Tiga Poin Emas Pembelajaran Fase 4 (Mobile):
1.  **Daur Ulang Memori RAM (`FlatList`)**: Menampilkan data list panjang di handphone wajib menggunakan komponen khusus pendaur ulang visual seperti `FlatList` agar performa HP relawan tidak memanas atau mengalami crash akibat kehabisan memori.
2.  **Keamanan Sesi Enkripsi (`SecureStore`)**: Token JWT login yang bersifat rahasia wajib disimpan di brankas terenkripsi hardware perangkat ponsel (`expo-secure-store`) untuk melindungi data privasi relawan dari pembobolan aplikasi spyware luar.
3.  **Peta & Sensor Fisik (`MapView` & `Linking`)**: Integrasi peta native dengan marker dinamis dan linking arah rute ke aplikasi eksternal Google/Apple Maps memberikan pengalaman navigasi perjalanan yang sangat mulus dan ramah pengguna bagi relawan PMI di jalan raya.
