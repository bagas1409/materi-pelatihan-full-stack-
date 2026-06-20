# Hari 78: Konfigurasi Rilis Native di `app.json`
## Memasang Logo Aplikasi, Splash Screen Loading, dan Konfigurasi Bundle ID Rilis

Selamat datang di Hari 78! Hari ini kita akan mempelajari cara menyetel **identitas fisik aplikasi** kita agar siap dikemas.

Selama ini, saat kita menjalankan aplikasi di HP lewat Expo Go, logo ikon aplikasi yang muncul di menu HP kita masih berupa logo default Expo (huruf 'chevron' biru), dan nama aplikasinya pun masih berupa nama folder template kita. Kita akan belajar cara merubah nama, memasang gambar logo buatan sendiri, mengatur gambar loading awal (**Splash Screen**), serta menyetel **Bundle Identifier** unik untuk Android dan iOS di file **`app.json`**.

---

## 1. Apa itu `app.json`?

### 💡 Analogi Dunia Nyata: "Brosur Formulir Akta Kelahiran Bayi"
Saat Anda melahirkan sebuah aplikasi mobile ke toko aplikasi dunia (Google Play Store / App Store):
*   Pemerintah toko aplikasi membutuhkan akta catatan sipil resmi untuk bayi tersebut.
*   **`name`**: Siapa nama panggilan bayi Anda? (Contoh: *"DonorKu"*).
*   **`icon`**: Cetakan foto wajah bayi untuk paspor identitas. (Logo ikon aplikasi ukuran `1024x1024` piksel).
*   **`bundleIdentifier`**: Kode sidik jari unik bayi di dunia yang tidak boleh kembar dengan bayi manapun di bumi (Contoh: `com.pmilampung.donorku`). Kode ini memastikan sistem operasi HP tidak tertukar saat melakukan update aplikasi kelak.

Semua akta catatan sipil di ekosistem Expo ditulis di dalam berkas konfigurasi bernama **`app.json`**.

---

## 2. Struktur Kode Konfigurasi `app.json` Premium

Buka file `app.json` di root folder proyek mobile Anda, lalu sesuaikan isinya dengan struktur konfigurasi rilis berikut:

```json
{
  "expo": {
    "name": "DonorKu",
    "slug": "donorku-mobile",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#dc2626"
    },
    "assetBundlePatterns": [
      "**/*"
    ],
    "ios": {
      "supportsTablet": false,
      "bundleIdentifier": "com.pmilampung.donorku",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.pmilampung.donorku",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

---

## 3. Penjelasan Parameter Kunci Rilis

1.  **`icon`**: Path mengarah ke gambar logo ikon aplikasi. Gambar wajib berbentuk kotak sempurna berukuran **`1024x1024 px`** berformat `.png`.
2.  **`splash`**: Konfigurasi gambar loading screen yang muncul sekitar 2 detik saat aplikasi pertama kali diketuk di HP. Properti `backgroundColor: "#dc2626"` membuat seluruh sisa layar kosong di sekitar gambar diwarnai merah PMI agar terlihat menyatu indah.
3.  **`android.package`**: Dinamakan **Package Name** di Android. Ditulis dengan format nama domain terbalik: `com.namaOrganisasi.namaAplikasi` (menggunakan huruf kecil tanpa spasi dan karakter aneh).
4.  **`android.versionCode`**: Angka bulat (integer) pengenal versi rilis untuk Google Play Store (misal: versi pertama diisi `1`, nanti saat update berikutnya dinaikkan menjadi `2`, dst). Pengguna tidak melihat angka ini.
5.  **`version`**: Nama versi visual yang dibaca langsung oleh pengguna HP di menu pengaturan (misal: `"1.0.0"`).

---

## 4. Latihan Soal Mandiri
1. Analisis skema `app.json` di atas.
2. Anda diminta memperbarui aplikasi DonorKu ke **versi kedua (update fitur)**.
3. Sebutkan parameter apa saja di dalam `app.json` yang harus Anda rubah nilainya agar Google Play Store mau menerima file instalasi update yang baru tersebut. Tuliskan contoh nilai barunya.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Parameter yang Wajib Dirubah untuk Update Versi:
Untuk merilis versi pembaruan (update), Anda wajib merubah 3 parameter berikut di `app.json`:
1.  **`version`**: Ubah teks versi visual pengguna menjadi lebih tinggi (contoh: dari `"1.0.0"` dinaikkan menjadi **`"1.1.0"`** atau **`"2.0.0"`**).
2.  **`android.versionCode`**: Naikkan angka bulat ini minimal `+1` dari versi sebelumnya (contoh: dari `1` wajib dinaikkan menjadi **`2`**). Jika Anda mengirim versi baru dengan versionCode yang sama dengan versi lama, Google Play Store akan menolak berkas tersebut secara otomatis.
3.  **`ios.buildNumber`**: Naikkan angka build number khusus untuk iOS (contoh: dari `"1"` dinaikkan menjadi **`"2"`**).
4.  **`package` / `bundleIdentifier`**: **TIDAK BOLEH DIRUBAH**. Nama paket harus tetap sama (`com.pmilampung.donorku`) selamanya. Jika nama paket diubah, HP pengguna tidak akan mendeteksi itu sebagai update aplikasi melainkan menganggapnya sebagai aplikasi baru yang berbeda sehingga data login lama relawan akan terputus.
