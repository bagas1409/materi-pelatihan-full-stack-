# Hari 29: React Router DOM - Setup & Navigasi Dasar
## Membuat Navigasi Menu Halaman Tanpa Reload Halaman Website

Selamat datang di Hari 29! Hari ini kita belajar **React Router DOM**. Pustaka ini digunakan untuk membagi aplikasi kita menjadi beberapa halaman (seperti halaman Dashboard, halaman Stok, dan halaman Event) tanpa membuat browser memuat ulang halaman (*reload*) saat berpindah menu.

---

## 1. Apa itu Routing di React?

### 💡 Analogi Dunia Nyata: "Papan Petunjuk Arah di Gedung Kantor PMI"
Bayangkan Anda berkunjung ke gedung markas PMI yang besar.
* **Cara Tradisional (Non-React / Web Lama)**: Setiap kali Anda ingin pindah dari "Ruang Pendaftaran" ke "Ruang Laboratorium", Anda harus keluar gedung, naik angkot, dan masuk lagi lewat pintu gerbang utama. (Ini seperti reload seluruh file HTML di browser).
* **Cara Modern (React Router)**: Anda tetap berada di dalam satu gedung yang sama. Ketika Anda berjalan ke arah tanda panah "Laboratorium", petugas hanya memindahkan sekat dinding ruangan di depan Anda untuk menampilkan peralatan lab secara instan. Anda tidak perlu keluar gedung!

Di React, semua halaman sebenarnya berada dalam satu file tunggal (`Single Page Application`). React Router DOM bertugas mengubah komponen mana yang digambar di layar berdasarkan alamat URL di browser.

---

## 2. Langkah Setup React Router DOM

Instal library routing di terminal proyek Anda:
```bash
npm install react-native-screens react-router-dom
```

Tiga komponen utama yang wajib Anda ketahui:
1. **`<BrowserRouter>`**: Pembungkus paling luar aplikasi untuk mengaktifkan pemantau URL browser.
2. **`<Routes>`**: Kumpulan daftar jalan (rute) yang tersedia di aplikasi Anda.
3. **`<Route>`**: Jalur spesifik. Menerima props `path` (alamat URL) dan `element` (halaman komponen yang mau ditunjukkan).
4. **`<Link>`**: Pengganti tag `<a>` HTML biasa. Wajib menggunakan Link agar perpindahan rute tidak memicu reload halaman.

---

## 3. Studi Kasus PMI: Navigasi Antara Dashboard, Stok, dan Halaman Event

Mari kita buat simulasi sistem perpindahan halaman di Admin Panel PMI.

### Kode Contoh Lengkap:

```jsx
// src/components/SimulasiRouting.jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// 1. Definisikan Halaman-Halaman Kecil (Pages)
const HalamanDashboard = () => (
    <div className="p-6 bg-purple-50 rounded-2xl border border-purple-100">
        <h2 className="text-lg font-bold text-purple-700">📊 Dashboard Utama</h2>
        <p className="text-xs text-purple-500 mt-1">Selamat datang di pusat kendali UDD PMI.</p>
    </div>
);

const HalamanStok = () => (
    <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
        <h2 className="text-lg font-bold text-red-700">📦 Inventaris Stok Darah</h2>
        <p className="text-xs text-red-500 mt-1">Kulkas Refrigerator A & B terpantau aman.</p>
    </div>
);

const HalamanEvent = () => (
    <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
        <h2 className="text-lg font-bold text-blue-700">📅 Jadwal Donor Darah Keliling</h2>
        <p className="text-xs text-blue-500 mt-1">Event terdekat di Alun-Alun Pringsewu hari Minggu.</p>
    </div>
);

// 2. Komponen Navigasi Utama
function SimulasiRouting() {
    return (
        <BrowserRouter>
            <div className="max-w-md bg-white rounded-3xl shadow-sm border border-slate-100 p-6 space-y-6">
                
                {/* MENU NAVIGASI (LINK) */}
                <nav className="flex justify-around bg-slate-50 p-2 rounded-2xl border border-slate-100">
                    <Link 
                        to="/" 
                        className="text-xs font-bold text-slate-500 hover:text-red-600 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        Dashboard
                    </Link>
                    <Link 
                        to="/stok" 
                        className="text-xs font-bold text-slate-500 hover:text-red-600 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        Stok Darah
                    </Link>
                    <Link 
                        to="/event" 
                        className="text-xs font-bold text-slate-500 hover:text-red-600 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        Jadwal Event
                    </Link>
                </nav>

                {/* WILAYAH PETA JALAN DAN PENAMPIL HALAMAN (ROUTES) */}
                <div className="min-h-[150px]">
                    <Routes>
                        <Route path="/" element={<HalamanDashboard />} />
                        <Route path="/stok" element={<HalamanStok />} />
                        <Route path="/event" element={<HalamanEvent />} />
                    </Routes>
                </div>

            </div>
        </BrowserRouter>
    );
}

export default SimulasiRouting;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah sistem navigasi sederhana untuk portal Rumah Sakit Swasta rekanan di `src/components/PortalRSNav.jsx`.
2. Gunakan `BrowserRouter` dan buat 3 rute alamat:
   * `/` (Beranda) $\rightarrow$ menampilkan pesan: `"Selamat datang RS Mitra Husada"`
   * `/minta-darah` $\rightarrow$ menampilkan pesan: `"Form Pengajuan Darah CITO"`
   * `/riwayat-transaksi` $\rightarrow$ menampilkan pesan: `"Daftar transaksi penerimaan darah"`
3. Buat menu navigasi di atasnya menggunakan tag `<Link>` untuk berpindah ke tiga halaman tersebut tanpa terjadi reload halaman browser.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```jsx
// src/components/PortalRSNav.jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const BerandaRS = () => <div className="p-4 bg-emerald-50 rounded-xl text-emerald-700 text-sm font-semibold">Selamat datang RS Mitra Husada</div>;
const MintaDarah = () => <div className="p-4 bg-red-50 rounded-xl text-red-700 text-sm font-semibold">Form Pengajuan Darah CITO</div>;
const RiwayatRS = () => <div className="p-4 bg-slate-50 rounded-xl text-slate-700 text-sm font-semibold">Daftar transaksi penerimaan darah</div>;

function PortalRSNav() {
    return (
        <BrowserRouter>
            <div className="max-w-sm p-6 bg-white rounded-2xl border border-slate-100 space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase">Portal RS Swasta</h3>
                
                {/* Menu Navigasi */}
                <div className="flex gap-2 text-xs">
                    <Link to="/" className="bg-slate-100 px-3 py-1.5 rounded hover:bg-emerald-50 hover:text-emerald-600 font-bold transition-colors">Beranda</Link>
                    <Link to="/minta-darah" className="bg-slate-100 px-3 py-1.5 rounded hover:bg-red-50 hover:text-red-600 font-bold transition-colors">CITO</Link>
                    <Link to="/riwayat-transaksi" className="bg-slate-100 px-3 py-1.5 rounded hover:bg-slate-200 font-bold transition-colors">Riwayat</Link>
                </div>

                {/* Switcher Halaman */}
                <Routes>
                    <Route path="/" element={<BerandaRS />} />
                    <Route path="/minta-darah" element={<MintaDarah />} />
                    <Route path="/riwayat-transaksi" element={<RiwayatRS />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default PortalRSNav;
```
*Mengapa dilarang menggunakan tag <a href="/stok"> di React?* Karena tag `<a>` memaksa browser meminta file HTML baru ke server, yang mengakibatkan layar berkedip putih, seluruh state memori React terhapus/reset dari nol, dan loading menjadi lambat. Tag `<Link>` dari React Router memotong proses ini secara internal menggunakan JavaScript tanpa reload browser.
*Apa fungsi path="/"?* Simbol garis miring tunggal melambangkan rute dasar (homepage/default) saat domain website dibuka pertama kali.
