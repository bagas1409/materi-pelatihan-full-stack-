# Hari 86: Debugging & Performance Profiling di Web Admin
## Melacak Komponen Lambat & Membaca Jejak Request Menggunakan Chrome DevTools

Selamat datang di Hari 86! Hari ini kita akan mempelajari cara melakukan **Debugging & Performance Profiling** (analisis kecepatan rendering) pada aplikasi frontend web admin panel.

Seiring bertambahnya fitur, website admin panel terkadang terasa lambat (lemot) saat memuat tabel data relawan yang sangat besar, atau gambar logo resolusi tinggi yang menghambat proses render awal. Kita akan belajar cara membaca panel **Network** dan **Performance** pada **Chrome DevTools** untuk melacak penyebab kemacetan kode kita secara ilmiah.

---

## 1. Tiga Panel Kunci Chrome DevTools untuk Profiling

### 💡 Analogi Dunia Nyata: "Montir Mobil Menggunakan Alat Scan OBD"
Bayangkan Anda adalah montir bengkel mobil ambulans PMI yang sedang mogok.
*   **Console Panel (Indikator Alarm Dashboard)**: Memunculkan lampu alarm merah berbunyi jika ada oli bocor/mesin meledak. (Membaca pesan `console.log` dan baris error merah JavaScript).
*   **Network Panel (Pencatat Pipa Bensin)**: Mengukur seberapa cepat bensin mengalir dari tangki ke karburator. Jika tangki bocor atau pipa tersumbat sampah $\rightarrow$ Anda tahu di bagian selang mana yang buntu. (Mengukur kecepatan request API backend dan waktu transfer file gambar).
*   **Performance Panel (Kamera Slow-Motion)**: Merekam pergerakan piston mesin dalam format milidetik lambat untuk mencari tahu mengapa mesin terasa bergetar kasar saat digas kencang. (Melacak komponen React mana yang melakukan re-render berlebihan yang membebani CPU komputer).

---

## 2. Studi Kasus PMI: Melacak Bottleneck File Gambar Gendut di Dashboard

Terkadang, pembuat konten website mengunggah gambar logo banner PMI yang belum dikompres (berukuran `8 MB` berformat `.png` mentah dari kamera DSLR). Akibatnya, website admin terasa mematung putih selama 5 detik saat pertama kali dibuka karena browser kehabisan bandwidth mengunduh gambar raksasa tersebut.

### Langkah-Langkah Menganalisis lewat Network Panel:
1.  Buka website admin panel Anda di Google Chrome.
2.  Klik kanan di sembarang tempat, lalu pilih **`Inspect`** (atau tekan tombol `F12` pada keyboard).
3.  Pilih tab menu **`Network`** di bagian atas jendela DevTools.
4.  Centang kotak **`Disable Cache`** (untuk menyimulasikan pengalaman pengunjung baru yang belum menyimpan memori gambar).
5.  Setel dropdown throttling dari *No Throttling* ke **`Fast 3G`** (untuk menyimulasikan sinyal internet lambat petugas di posko bencana).
6.  Muat ulang halaman browser Anda (F5).
7.  Perhatikan daftar file yang terunduh:
    *   Cari baris file gambar yang memiliki kolom **`Size`** di atas `1 MB` atau kolom **`Time`** di atas `2.0 s` (2 detik).
    *   File inilah yang menjadi biang kerok kelambatan website!
    *   **Solusi**: Kompres gambar tersebut menggunakan alat kompresi (seperti TinyPNG) menjadi format `.webp` yang hemat ukuran hingga di bawah `100 KB` sebelum diunggah kembali ke server.

---

## 3. Profiling Re-Rendering React Menggunakan React DevTools

Untuk melacak rendering berlebihan di React:
1.  Instal ekstensi browser **React Developer Tools** di Chrome Web Store.
2.  Buka DevTools (F12) dan lompat ke tab menu baru bernama **`⚛️ Profiler`**.
3.  Klik tombol lingkaran biru **`Start Profiling`** (Rekam).
4.  Lakukan interaksi di website Anda (misal mengetik di form tambah stok darah).
5.  Klik tombol lingkaran merah **`Stop Profiling`** (Berhenti).
6.  React DevTools akan memunculkan diagram batang warna-warni (**Flamegraph**):
    *   Komponen berwarna **kuning/oranye** $\rightarrow$ Komponen yang memakan waktu render paling lama.
    *   Komponen berwarna **abu-abu** $\rightarrow$ Komponen sehat yang tidak mengalami re-render sia-sia.
    *   Arahkan kursor Anda ke atas batang oranye untuk membaca alasan spesifik mengapa komponen tersebut terpaksa menggambar ulang (misal: *"Hook 2 changed"* atau *"Props changed"*).

---

## 4. Latihan Soal Mandiri
1. Analisis hasil rekaman DevTools Profiler React Anda.
2. Jika sebuah komponen tabel relawan mengalami render ulang (re-render) sebanyak 50 kali setiap kali pengguna mengetik satu huruf di kolom pencarian, sebutkan teknik optimasi React yang harus dipasang untuk mencegah pemborosan CPU tersebut. (Petunjuk: Hubungkan dengan hook memori dari Hari 33).

---

## 5. Kunci Jawaban Soal & Penjelasan

### Langkah Optimasi Komponen Lambat:
Untuk mencegah re-render berlebihan saat pengguna mengetik di kolom input pencarian:
1.  **Gunakan Teknik Debouncing**: Jangan pemicu query filter API berjalan di setiap ketukan jempol (per huruf). Gunakan fungsi timer tunda (misal: tunggu jeda ketikan berhenti selama `300ms`, baru tembak API pencarian ke backend).
2.  **Bungkus Komponen Anak dengan `React.memo`**: Jika komponen anak (seperti baris item list tabel) tidak mengalami perubahan properti props, bungkus komponen tersebut menggunakan `React.memo(KomponenAnak)` agar React tidak memboroskan tenaga menggambar ulang visualnya.
3.  **Gunakan `useMemo` & `useCallback`**: Simpan hasil kalkulasi data pencarian menggunakan `useMemo` dan amankan referensi fungsi pencarian menggunakan `useCallback` agar React tidak menciptakan instansi memori baru di setiap siklus render halaman.
