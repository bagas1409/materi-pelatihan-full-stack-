# ROADMAP PELATIHAN 90 HARI: FULLSTACK SOFTWARE ENGINEERING
## Studi Kasus Utama: Ekosistem PMI (DonorKu Mobile App + Admin Panel UDD)

Roadmap ini membagi proses belajar menjadi **90 hari** terstruktur. Setiap hari berfokus pada satu topik spesifik dengan studi kasus langsung yang merupakan potongan dari aplikasi PMI. Di akhir hari ke-90, seluruh potongan kode harian ini akan menyatu menjadi aplikasi PMI yang utuh.

---

## 🗺️ FASE 1: DASAR PEMROGRAMAN & WEB (HARI 1 - 15)
*Fokus: Menguasai bahasa dasar pembentuk aplikasi web (HTML, CSS, JavaScript Modern).*

*   **Hari 1**: Pengenalan HTML & Struktur Dokumen Dasar
    * *Studi Kasus*: Membuat layout awal Form Pendaftaran Pendonor Darah (input nama, email, gol darah).
*   **Hari 2**: Dasar CSS - Pewarnaan, Tipografi & Box Model (Margin & Padding)
    * *Studi Kasus*: Menghias card indikator golongan darah agar berwarna merah/abu-abu.
*   **Hari 3**: Layouting Modern CSS dengan Flexbox
    * *Studi Kasus*: Membuat susunan navigasi header Admin UDD PMI (Logo kiri, menu kanan).
*   **Hari 4**: Layouting Modern CSS dengan Grid
    * *Studi Kasus*: Membuat susunan grid stok golongan darah (A, B, AB, O).
*   **Hari 5**: Pengenalan JavaScript - Variabel (`let`, `const`) & Tipe Data
    * *Studi Kasus*: Menyimpan informasi profil Unit Donor Darah (UDD) PMI Pringsewu.
*   **Hari 6**: Operator Aritmatika, Perbandingan & Logika JS
    * *Studi Kasus*: Validasi kelayakan donor berdasarkan syarat usia (>= 17) & berat badan (>= 45).
*   **Hari 7**: Percabangan JS (`if`, `else if`, `else`, `switch`)
    * *Studi Kasus*: Menentukan kategori kelayakan donor berdasarkan riwayat tensi darah.
*   **Hari 8**: Perulangan JS (`for`, `while`, `forEach`)
    * *Studi Kasus*: Menampilkan daftar nama pasien yang sedang membutuhkan transfusi darah.
*   **Hari 9**: Fungsi JS - Deklarasi, Parameter & Return Value
    * *Studi Kasus*: Membuat fungsi konversi satuan volume kantong darah ke mili-liter (ml).
*   **Hari 10**: Array di JS - Manipulasi Elemen & Pencarian
    * *Studi Kasus*: Mengelola antrean golongan darah masuk UDD.
*   **Hari 11**: Object di JS - Properti, Metode & Nested Object
    * *Studi Kasus*: Merepresentasikan objek profile pendonor lengkap dengan data rekam medisnya.
*   **Hari 12**: ES6+ Arrow Functions & Destructuring
    * *Studi Kasus*: Ekstraksi cepat data dari objek permintaan darah dari RS Swasta.
*   **Hari 13**: ES6+ Array Methods - `.map()` & `.filter()`
    * *Studi Kasus*: Memisahkan stok darah kritis (< 5 kantong) dari stok darah yang aman.
*   **Hari 14**: ES6+ Array Methods - `.reduce()` & `.find()`
    * *Studi Kasus*: Menghitung total seluruh kantong darah yang ada di kulkas UDD.
*   **Hari 15**: Penanganan Error (Try-Catch) & Asynchronous JS (async/await)
    * *Studi Kasus*: Mensimulasikan jeda loading saat memproses data donor darah dari server.

---

## 🗺️ FASE 2: FRONTEND MODERN DENGAN REACT & TAILWIND (HARI 16 - 35)
*Fokus: Membangun antarmuka web admin panel yang dinamis, cepat, dan responsif.*

*   **Hari 16**: Setup React dengan Vite, TypeScript & Struktur Proyek
    * *Studi Kasus*: Inisialisasi folder proyek Admin Panel PMI.
*   **Hari 17**: Integrasi Tailwind CSS - Utilitas Kelas & Konsep Desain Sistem
    * *Studi Kasus*: Mendesain card visual monitoring suhu lemari es cold-chain penyimpanan darah.
*   **Hari 18**: Pengenalan JSX & Pembuatan Komponen Pertama
    * *Studi Kasus*: Membuat komponen lencana status `BloodBadge` (A, B, AB, O).
*   **Hari 19**: Bekerja dengan React Props
    * *Studi Kasus*: Mengirimkan data label, nilai, dan ikon ke komponen metrik `StatCard` secara dinamis.
*   **Hari 20**: List & Key Rendering di React
    * *Studi Kasus*: Merender tabel riwayat donasi relawan secara rapi.
*   **Hari 21**: Reaktivitas dengan State `useState`
    * *Studi Kasus*: Membuat tombol pencatatan pemakaian internal transfusi pasien RS.
*   **Hari 22**: Event Handling & Form Binding (Controlled Components)
    * *Studi Kasus*: Membuat form input donasi darah baru yang menangkap input nama dan golongan darah.
*   **Hari 23**: Lifecycle Komponen & Hook `useEffect`
    * *Studi Kasus*: Mengambil data stok darah secara berkala menggunakan timer interval.
*   **Hari 24**: Sinkronisasi State & Mengatasi Props Drilling
    * *Studi Kasus*: Membagikan state antrean donor terbaru ke beberapa komponen panel samping.
*   **Hari 25**: React Context API - Global State
    * *Studi Kasus*: Menyimpan status tema (dark/light mode) untuk seluruh halaman web Admin.
*   **Hari 26**: Desain Antarmuka Premium - Glassmorphism & Transparansi
    * *Studi Kasus*: Membuat container panel bergaya kaca transparan (`glass-panel`) yang mewah.
*   **Hari 27**: Tipografi & Kerapatan Informasi UI (*Data Density*)
    * *Studi Kasus*: Mendesain tabel riwayat transaksi distribusi darah yang padat informasi namun tetap bersih.
*   **Hari 28**: Micro-Animations & Interaktivitas Hover
    * *Studi Kasus*: Menerapkan transisi hover halus pada Grid Matriks Persediaan darah.
*   **Hari 29**: React Router DOM - Setup & Navigasi Dasar
    * *Studi Kasus*: Mengonfigurasi rute `/dashboard`, `/events`, dan `/stocks`.
*   **Hari 30**: Layout Dinamis & Rute Bersarang (*Nested Routes*)
    * *Studi Kasus*: Membuat `MainLayout` dengan Sidebar navigasi kiri dan header atas.
*   **Hari 31**: Dynamic Routing & URL Params di React Router
    * *Studi Kasus*: Membuat halaman detail riwayat donor khusus berdasarkan nomor ID Relawan.
*   **Hari 32**: Custom Hook di React
    * *Studi Kasus*: Membuat fungsi `useBloodStock` untuk memisahkan logika stok dari kode tampilan.
*   **Hari 33**: Optimasi Performa dengan `useMemo` & `useCallback`
    * *Studi Kasus*: Mencegah render ulang tabel ketika memfilter ribuan data relawan donor.
*   **Hari 34**: TypeScript dalam React - Menambahkan Keamanan Tipe Data (*Type Safety*)
    * *Studi Kasus*: Membuat deklarasi interface untuk data `User`, `Donor`, dan `BloodRequest`.
*   **Hari 35**: Integrasi Komponen Lucide React & Tailwind
    * *Studi Kasus*: Menampilkan ikon indikator urgensi khusus untuk permintaan berstatus DARURAT (CITO).

---

## 🗺️ FASE 3: BACKEND REST API DENGAN NODE.JS, EXPRESS, & PRISMA (HARI 36 - 60)
*Fokus: Membangun server web REST API, mengelola database PostgreSQL/MySQL, serta mengamankan sistem.*

*   **Hari 36**: Setup Node.js & Pembuatan Server Express.js Pertama
    * *Studi Kasus*: Menginisialisasi server backend API untuk ekosistem PMI.
*   **Hari 37**: REST API Design & Routing di Express
    * *Studi Kasus*: Merancang rute API seperti `GET /api/stocks` dan `POST /api/requests`.
*   **Hari 38**: Request Handling - Query, Params, & Body Parsing
    * *Studi Kasus*: Memproses filter pencarian golongan darah yang dikirim dari klien.
*   **Hari 39**: Middleware Express - Konsep & Implementasi
    * *Studi Kasus*: Membuat middleware logger untuk mencatat setiap aktivitas akses API yang masuk.
*   **Hari 40**: Error Handling Middleware di Express
    * *Studi Kasus*: Menangani error ketika server gagal memproses database tanpa menghentikan jalannya aplikasi.
*   **Hari 41**: Arsitektur MCR (Model-Controller-Route)
    * *Studi Kasus*: Memecah dan merapikan folder backend API PMI.
*   **Hari 42**: Pengenalan Database Relasional & Hubungan SQL
    * *Studi Kasus*: Merancang skema relasi antara user, cabang UDD, stok, dan riwayat donor.
*   **Hari 43**: Setup Prisma ORM & Koneksi Database Relasional
    * *Studi Kasus*: Menghubungkan server Express ke database lokal melalui file `.env`.
*   **Hari 44**: Menulis Skema Model Prisma (`schema.prisma`)
    * *Studi Kasus*: Mendeklarasikan tabel database `User`, `Region`, dan `BloodStock` di Prisma.
*   **Hari 45**: Prisma Migrations & Sinkronisasi DB
    * *Studi Kasus*: Menjalankan perintah migrasi untuk membuat tabel asli di dalam PostgreSQL/MySQL.
*   **Hari 46**: Operasi CRUD Prisma - Create & Read
    * *Studi Kasus*: Menyimpan data pendaftaran relawan baru ke database.
*   **Hari 47**: Operasi CRUD Prisma - Update & Delete
    * *Studi Kasus*: Memperbarui kuantitas stok darah UDD setelah terjadi transfusi.
*   **Hari 48**: Query Relasional & Include di Prisma
    * *Studi Kasus*: Mengambil data detail cabang UDD lengkap beserta daftar stok darah di dalamnya.
*   **Hari 49**: Database Seeding dengan Prisma Client
    * *Studi Kasus*: Mengisi database kosong dengan data dummy awal wilayah PMI Lampung secara otomatis.
*   **Hari 50**: Enkripsi Password dengan Bcrypt
    * *Studi Kasus*: Mencegah kebocoran password dengan teknik hashing sebelum disimpan ke database.
*   **Hari 51**: Konsep Autentikasi JWT (JSON Web Token)
    * *Studi Kasus*: Membuat token identitas digital saat pengguna berhasil masuk (*login*).
*   **Hari 52**: Middleware Proteksi Rute JWT (Auth Guard)
    * *Studi Kasus*: Memblokir request ke API stok darah jika klien tidak menyertakan token JWT yang sah.
*   **Hari 53**: Otorisasi Berbasis Peran (*Role-Based Access Control*)
    * *Studi Kasus*: Membatasi hak akses pengisian stok darah hanya untuk user ber-role `ADMIN_PMI`.
*   **Hari 54**: Validasi Skema Payload dengan Zod
    * *Studi Kasus*: Validasi otomatis data input donor (contoh: memastikan email valid dan jumlah kantong positif).
*   **Hari 55**: Penanganan Lintas Asal CORS di Express
    * *Studi Kasus*: Mengonfigurasi server agar mau menerima request dari domain web frontend.
*   **Hari 56**: Setup Axios Instance & Response Interceptors di React
    * *Studi Kasus*: Mengonfigurasi klien HTTP di frontend agar otomatis menyisipkan token JWT.
*   **Hari 57**: Integrasi Auth JWT di Frontend React
    * *Studi Kasus*: Menyimpan token di LocalStorage dan mengalihkan halaman ke login jika token kedaluwarsa.
*   **Hari 58**: Data Fetching Riil di Admin Panel
    * *Studi Kasus*: Mengganti data statis dashboard dengan data riil dari database melalui API.
*   **Hari 59**: Pengiriman Formulir Dinamis dari React ke DB
    * *Studi Kasus*: Menyimpan data pengajuan stok baru dari RS Swasta ke database backend.
*   **Hari 60**: Integrasi CRUD Relasional Frontend-Backend
    * *Studi Kasus*: Fitur pendaftaran event donor darah keliling di admin panel langsung memperbarui DB.

---

## 🗺️ FASE 4: MOBILE APP DENGAN REACT NATIVE & EXPO (HARI 61 - 80)
*Fokus: Membangun aplikasi mobile native untuk pendonor (Android/iOS) dengan fitur GPS.*

*   **Hari 61**: Pengenalan React Native & Setup Expo CLI
    * *Studi Kasus*: Menginisialisasi proyek mobile **DonorKu**.
*   **Hari 62**: Antarmuka Mobile - Layouting dengan StyleSheet
    * *Studi Kasus*: Mendesain halaman beranda aplikasi mobile DonorKu.
*   **Hari 63**: Komponen Input & Form Mobile
    * *Studi Kasus*: Membuat form pengisian kuesioner kelayakan donor di layar handphone.
*   **Hari 64**: Rendering List Efisien di HP - FlatList
    * *Studi Kasus*: Menampilkan daftar riwayat donor relawan secara lancar tanpa hambatan memori.
*   **Hari 65**: Integrasi Styling Tailwind di Mobile (NativeWind)
    * *Studi Kasus*: Mendesain card event donor darah keliling PMI dengan utility class Tailwind.
*   **Hari 66**: Expo Router - Struktur Rute Berbasis File
    * *Studi Kasus*: Mengatur folder `app/` untuk navigasi rute aplikasi mobile.
*   **Hari 67**: Membuat Tab Navigasi Bawah (*Bottom Tabs*)
    * *Studi Kasus*: Menyusun menu navigasi Beranda, Radar Peta UDD, dan Profil.
*   **Hari 68**: Navigasi Stack & Detail Halaman
    * *Studi Kasus*: Berpindah dari list event ke halaman detail deskripsi event donor darah.
*   **Hari 69**: Proteksi Rute Sesi Autentikasi Mobile
    * *Studi Kasus*: Menyimpan token login secara terenkripsi di HP menggunakan `expo-secure-store`.
*   **Hari 70**: Pembuatan Komponen Kartu Profil & Integrasi Logout
    * *Studi Kasus*: Merancang UI profil pendonor dan fungsi pembersihan sesi login di HP.
*   **Hari 71**: Integrasi Peta Native - Setup `react-native-maps`
    * *Studi Kasus*: Menampilkan peta interaktif dasar pada halaman radar lokasi PMI.
*   **Hari 72**: Merender Marker Dinamis di Atas Peta
    * *Studi Kasus*: Menandai lokasi koordinat kantor-kantor cabang UDD PMI di Lampung.
*   **Hari 73**: Integrasi GPS Device & Izin Sensor Lokasi
    * *Studi Kasus*: Mendeteksi koordinat latitude/longitude HP pengguna saat ini menggunakan `expo-location`.
*   **Hari 74**: Navigasi Peta Eksternal dengan Linking API
    * *Studi Kasus*: Membuka aplikasi Google Maps/Apple Maps HP saat info kantor UDD diketuk.
*   **Hari 75**: Menghubungkan Form Mobile ke Server API Backend
    * *Studi Kasus*: Fitur tombol "Daftar Donor Antrean" di HP mengirim data ke database backend.
*   **Hari 76**: Penanganan Status Jaringan & Indikator Loading di Mobile
    * *Studi Kasus*: Menampilkan animasi loading berputar saat aplikasi sedang menghubungi server.
*   **Hari 77**: Push Notifications Lokal dengan `expo-notifications`
    * *Studi Kasus*: Memicu notifikasi alarm di HP sebagai pengingat jadwal donor darah kembali.
*   **Hari 78**: Konfigurasi Rilis Native di `app.json`
    * *Studi Kasus*: Memasang logo aplikasi, splash screen loading, dan konfigurasi bundle ID rilis.
*   **Hari 79**: Konfigurasi EAS CLI & Kredensial Keystore Android
    * *Studi Kasus*: Mempersiapkan akun Expo dan sertifikat rilis untuk proses build.
*   **Hari 80**: Ekspor Aplikasi Menjadi Standalone APK
    * *Studi Kasus*: Menjalankan perintah build cloud untuk menghasilkan file instalan `donorku.apk`.

---

## 🗺️ FASE 5: FITUR ADVANCED, INTEGRASI AKHIR & DEPLOYMENT (HARI 81 - 90)
*Fokus: Mengoptimalkan performa, menambah fitur penunjang, serta meluncurkan aplikasi ke internet.*

*   **Hari 81**: Uji Responsivitas UI di Berbagai Resolusi Layar
    * *Studi Kasus*: Merapikan grid dashboard admin panel agar rapi di tablet dan layar laptop kecil.
*   **Hari 82**: Keamanan API Tingkat Lanjut - Helmet & Rate Limiting
    * *Studi Kasus*: Melindungi server dari serangan spam request berlebih.
*   **Hari 83**: Sinkronisasi Data Real-time dengan Polling Mekanisme
    * *Studi Kasus*: Memastikan stok darah di dashboard ter-update otomatis jika ada transaksi baru.
*   **Hari 84**: Integrasi Fitur CITO Darurat Dashboard
    * *Studi Kasus*: Memunculkan lonceng notifikasi dan animasi berkedip merah saat ada permintaan CITO masuk.
*   **Hari 85**: Export Laporan Stok Darah ke PDF / Excel
    * *Studi Kasus*: Tombol cetak berkas laporan distribusi bulanan untuk diserahkan ke kepala UDD.
*   **Hari 86**: Debugging & Performance Profiling di Web Admin
    * *Studi Kasus*: Menggunakan Chrome DevTools untuk melacak file gambar atau kode lambat.
*   **Hari 87**: Debugging & Crash Analysis di Mobile App
    * *Studi Kasus*: Melacak penyebab aplikasi crash atau lambat saat memproses radar peta.
*   **Hari 88**: Deployment Server API ke Layanan Cloud (Railway / Render / VPS)
    * *Studi Kasus*: Menghosting server Node.js dan database agar bisa diakses online dari mana saja.
*   **Hari 89**: Deployment Frontend Web Admin ke Vercel / Netlify
    * *Studi Kasus*: Meluncurkan website admin panel ke internet secara gratis dengan sertifikat SSL aman.
*   **Hari 90**: Final End-to-End (E2E) Testing Ekosistem PMI
    * *Studi Kasus*: Menguji alur utuh: daftar akun di HP -> donor di UDD -> stok bertambah di website dashboard.

---

> [!TIP]
> **Rencana Langkah Selanjutnya:**
> Kita akan membuat file penjelasan untuk setiap harinya satu per satu. Setiap file akan berisi teori mendalam, contoh kode lengkap dengan fungsi-fungsinya, latihan soal, dan cara implementasinya pada studi kasus PMI ini. 
