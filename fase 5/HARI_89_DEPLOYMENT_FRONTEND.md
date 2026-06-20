# Hari 89: Deployment Frontend Web Admin ke Vercel / Netlify
## Meluncurkan Website Admin Panel ke Internet Secara Gratis dengan Sertifikat SSL HTTPS Aman

Selamat datang di Hari 89! Hari ini kita akan mempelajari cara merilis (deploy) **Website Frontend React Admin Panel** kita ke layanan cloud CDN berkecepatan tinggi: **Vercel** atau **Netlify**.

Berbeda dengan backend yang membutuhkan server komputasi aktif (Node.js runtime), berkas frontend React setelah di-build hanya berupa berkas statis biasa (HTML, CSS, dan JS). Kita bisa menaruh berkas-berkas ini di jaringan server global (Edge Network) agar website admin panel DonorKu bisa dimuat secepat kilat dari belahan dunia manapun secara gratis.

---

## 1. Proses Bundling Produksi (Vite / React Build)

### 💡 Analogi Dunia Nyata: "Mengemas Paket Makanan Instan Ekspor"
*   **Proyek Lokal (Dapur Masak)**: Anda memiliki puluhan bahan baku mentah (file `.jsx`, file CSS longgar, puluhan folder komponen terpisah) di dalam folder kerja laptop Anda. Anda butuh kompor pemanas (`npm run dev`) untuk menyajikannya di browser lokal.
*   **Proyek Produksi (`npm run build`)**: Sebelum diekspor ke luar negeri, Anda memasukkan seluruh bahan mentah tadi ke dalam mesin pengepakan pabrik. Mesin akan:
    *   **Minify**: Membuang semua spasi kosong, baris baru, komentar kode, dan memperpendek nama variabel (contoh: dari `namaLengkap` disingkat menjadi `a`) agar ukuran file menjadi sekecil mungkin.
    *   **Bundle**: Menggabungkan 50 file komponen `.jsx` terpisah menjadi 1 file JavaScript tunggal (`index.js`).
    *   Hasil akhirnya berupa folder bernama **`dist/`** atau **`build/`** yang berisi makanan kalengan instan siap santap oleh browser client tanpa butuh kompor Node.js lagi.

---

## 2. Pilihan Platform Deployment Frontend
1.  **Vercel (`vercel.com`)**: Dibuat khusus oleh tim Next.js, sangat populer, memiliki integrasi integrasi Git otomatis tercanggih saat ini.
2.  **Netlify (`netlify.com`)**: Menyediakan fitur formulir kontak bawaan dan redirect routing yang sangat tangguh untuk Single Page Application (SPA).

---

## 3. Studi Kasus PMI: Mendeploy Web React ke Vercel

Berikut adalah langkah rilis aman:

### Langkah 1: Siapkan Berkas Konfigurasi Routing
React Router adalah Single Page Application (SPA). Jika admin PMI memuat ulang halaman secara paksa di URL sub-rute (misal me-refresh browser saat berada di URL `https://pmi-admin.vercel.app/dashboard`), server Vercel akan kebingungan mencari folder `/dashboard/index.html` fisik dan melempar error **`404 Not Found`**.

Untuk mengatasinya, buat berkas bernama **`vercel.json`** di root folder proyek frontend React Anda untuk mengalihkan seluruh request ke halaman gerbang utama `index.html`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Langkah 2: Hubungkan Repositori Git ke Vercel
1.  Unggah kode frontend React Anda ke GitHub.
2.  Buka web [vercel.com](https://vercel.com) dan masuk menggunakan akun GitHub Anda.
3.  Klik tombol **`Add New`** $\rightarrow$ **`Project`**.
4.  Pilih repositori frontend PMI Anda.
5.  Setel konfigurasi build (Vercel biasanya mendeteksi secara otomatis jika Anda menggunakan Vite):
    *   **Framework Preset**: `Vite` (atau `Create React App`)
    *   **Build Command**: `npm run build`
    *   **Output Directory**: `dist` (atau `build`)
6.  Klik tombol **`Deploy`**.
7.  Dalam waktu kurang dari 1 menit, Vercel selesai mengemas web Anda dan memberikan link domain HTTPS aman (SSL gratis aktif otomatis):
    ```
    https://donorku-admin.vercel.app
    ```

---

## 4. Latihan Soal Mandiri
1. Analisis isi file konfigurasi `vercel.json` di atas.
2. Mengapa Single Page Application (SPA) seperti React membutuhkan aturan rewrite `destination: "/index.html"` di sisi server hosting?
3. Jelaskan apa yang akan dialami oleh browser pengguna jika kita menghapus berkas konfigurasi `vercel.json` tersebut saat mereka mencoba menekan tombol F5 (refresh) di halaman detail stok.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Analisis Masalah Routing SPA:
1.  **Mengapa Terjadi Error 404 Tanpa vercel.json**: Di web tradisional, jika kita membuka URL `/dashboard/stok`, server web akan mencari folder bernama `dashboard` dan file bernama `stok.html` di dalam komputernya. Di React, file fisik tersebut **tidak pernah ada**. React hanya memiliki satu file fisik tunggal yaitu `index.html`. Proses perpindahan halaman diatur oleh kode JavaScript internal browser (*Client-Side Routing*).
2.  **Fungsi Rewrite**: Aturan `vercel.json` memberi instruksi kepada server Vercel: *"Jika ada pengunjung meminta halaman alamat sub-folder manapun (seperti `/stok`, `/profil`, dll), jangan bingung mencari folder fisik tersebut. Cukup serahkan file `index.html` utama kami ke browser mereka, biar kode React Router di dalam browser yang menggambar tampilannya secara mandiri"*.
3.  **Dampak Jika Dihapus**: Jika dihapus, saat pertama kali dibuka lewat beranda (`/`) website akan lancar. Namun begitu pengguna melompat ke menu stok lalu tidak sengaja menekan F5/Refresh, browser akan langsung menampilkan layar putih bertuliskan **"404 Page Not Found"** karena server Vercel gagal menemukan berkas fisik di direktori tersebut.
