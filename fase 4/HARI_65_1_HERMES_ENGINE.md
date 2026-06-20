# Hari 65.1: Mengenal Hermes JS Engine
## Bagaimana Mesin JavaScript Khusus Mobile Membikin Aplikasi HP DonorKu Sangat Cepat & Ringan RAM

Selamat datang di Hari 65.1! Ini adalah materi tambahan penting untuk membantu Anda memahami sisi optimasi performa mesin internal aplikasi mobile React Native.

Di web, JavaScript kita dijalankan oleh mesin browser (seperti V8 Engine di Google Chrome). Di handphone, React Native menggunakan mesin kompilator khusus besutan tim engineering Facebook (Meta) bernama **Hermes**. Hermes dirancang dari nol khusus agar aplikasi JavaScript di ponsel pintar berkinerja tinggi. Mari kita pelajari cara kerjanya.

---

## 1. Masalah Mesin JavaScript Tradisional di HP

### 💡 Analogi Dunia Nyata: "Membawa Koki Mentah vs Membawa Makanan Kemasan Matang"
*   **Mesin V8/JSC Tradisional (Membawa Koki Mentah)**: Saat aplikasi dibuka di HP, server mengirimkan berkas JavaScript mentah seberat 5MB. HP terpaksa menyalakan mesin internalnya untuk mem-parsing, membaca baris demi baris, dan menerjemahkannya ke bahasa mesin biner HP sesaat setelah aplikasi diketuk (*Just-In-Time Compilation / JIT*). Proses memasak mendadak ini membuat baterai HP panas, konsumsi RAM melonjak besar, dan layar HP mematung putih selama 3 detik sebelum halaman pertama muncul.
*   **Hermes Engine (Makanan Kemasan Siap Saji)**: Sebelum aplikasi diunggah ke Play Store, mesin kompilator Hermes di laptop developer sudah memasak dan menerjemahkan seluruh berkas JavaScript mentah kita menjadi kode biner matang (**Bytecode**) siap saji (*Ahead-Of-Time Compilation / AOT*). Saat HP relawan membuka aplikasi, HP tidak perlu memasak lagi. HP langsung melahap Bytecode tersebut seketika. Aplikasi langsung menyala dalam hitungan milidetik (*Instant Startup*).

---

## 2. Tiga Keunggulan Utama Hermes Engine

1.  **Waktu Start Aplikasi Super Cepat (Faster Time-to-Interactive)**: Aplikasi memangkas waktu blank loading awal splash screen hingga **50% lebih cepat** dibanding mesin JavaScript biasa.
2.  **Ukuran File APK Lebih Kecil (Reduced APK Size)**: Karena engine Hermes sangat ramping dan efisien, ukuran file mentah instalasi APK DonorKu menyusut drastis sekitar **5 s.d 10 Megabyte**, menghemat kuota unduhan relawan di Play Store.
3.  **Hemat Penggunaan RAM (Lower Memory Footprint)**: Hermes menata alokasi memori secara ketat, menghindari proses penumpukan sampah memori (*Garbage Collection*) yang sering memicu patah-patah visual saat pengguna melakukan scroll cepat pada list stok darah.

---

## 3. Cara Memastikan Hermes Aktif di Proyek Expo Anda

Buka berkas `app.json` Anda. Pastikan parameter **`jsEngine`** disetel ke nilai **`hermes`** (secara default di Expo SDK modern, Hermes sudah otomatis menyala secara bawaan):

```json
{
  "expo": {
    "name": "DonorKu",
    "slug": "donorku-mobile",
    "jsEngine": "hermes", // Menyalakan kompilasi Hermes untuk optimalisasi HP
    "android": {
      "jsEngine": "hermes"
    },
    "ios": {
      "jsEngine": "hermes"
    }
  }
}
```

---

## 4. Latihan Soal Mandiri
1. Jelaskan perbedaan cara kerja kompilasi *Just-In-Time (JIT)* pada browser web tradisional dengan kompilasi *Ahead-Of-Time (AOT)* yang diterapkan oleh Hermes Engine pada aplikasi mobile React Native.
2. Mengapa pengurangan memori RAM (memory footprint) sangat penting bagi kenyamanan relawan PMI di Lampung yang mayoritas menggunakan HP tipe entry-level (spesifikasi RAM kecil di bawah 3GB)?

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban 1: Perbedaan JIT vs AOT
*   **Just-In-Time (JIT)**: Kompilasi terjadi **di dalam perangkat pengguna** saat program sedang berjalan. Browser mengunduh file teks JavaScript mentah, menganalisisnya, lalu menerjemahkannya ke bahasa mesin di tempat. Keuntungannya fleksibel untuk web, kekurangannya memakan daya baterai dan memori HP saat rendering pertama.
*   **Ahead-Of-Time (AOT)**: Kompilasi terjadi **di komputer developer/server build** sebelum aplikasi didistribusikan. File JavaScript mentah diubah terlebih dahulu menjadi file biner siap eksekusi (Bytecode). HP pengguna tidak perlu lagi mem-parsing kode teks, melainkan langsung mengeksekusi biner matang tersebut secara instan.

### Jawaban 2: Pentingnya Hemat RAM di HP Spek Rendah
Ponsel entry-level dengan RAM di bawah 3GB sangat rawan mengalami kehabisan memori jika dipaksa menjalankan proses parsing JavaScript yang berat.
*   Jika aplikasi memakan banyak RAM, sistem operasi Android akan secara agresif mematikan aplikasi latar belakang lain, membuat HP terasa sangat panas, layar lag tersendat-sendat saat menggeser peta UDD, atau bahkan mengeluarkan aplikasi secara mendadak (*Out Of Memory Crash*).
*   Hermes menjamin penggunaan RAM tetap minim dan stabil, sehingga relawan dengan HP berspesifikasi rendah sekalipun tetap bisa menggunakan aplikasi DonorKu dengan lancar, responsif, dan dingin di tangan.
