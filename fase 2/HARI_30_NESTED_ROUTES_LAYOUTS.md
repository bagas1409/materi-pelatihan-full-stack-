# Hari 30: Layout Dinamis & Rute Bersarang (Nested Routes)
## Membuat Kerangka Web (Sidebar & Header) yang Menetap di Semua Halaman

Selamat datang di Hari 30! Hari ini kita akan mempelajari teknik **Nested Routes (Rute Bersarang)** dan komponen **`<Outlet>`**. 

Teknik ini digunakan untuk membuat struktur website profesional di mana kerangka luar (seperti Sidebar navigasi kiri dan Header atas) tetap diam menetap di posisinya, sementara hanya area konten tengah saja yang berubah-ubah saat menu diklik.

---

## 1. Apa itu Nested Routes & Layout?

### 💡 Analogi Dunia Nyata: "Bingkai Foto dengan Slot Kaca Geser"
Bayangkan Anda membeli sebuah bingkai foto kayu gantung yang mewah.
* Bingkai kayu terluar dan gantungan tali adalah **Layout Utama (Sidebar & Header)**. Bingkai ini tidak pernah Anda buang atau lepas dari dinding.
* Di bagian tengah bingkai, terdapat slot kaca berlubang tempat memasukkan kertas foto. Anda bisa dengan mudah menggeser keluar foto "Liburan" dan memasukkan foto "Keluarga" **tanpa menurunkan bingkai kayunya dari dinding**.
* Lubang kaca tempat foto berganti-ganti di tengah bingkai ini disebut **`<Outlet>`** di React Router.

Tanpa sistem Layout, jika Anda memiliki 10 halaman, Anda terpaksa menyalin ulang kode visual Sidebar dan Header yang sama sebanyak 10 kali di setiap halaman. Itu adalah pemborosan baris kode!

---

## 2. Cara Kerja `<Outlet>`
Di React Router, kita bisa menaruh `<Route>` di dalam `<Route>` lainnya:

```jsx
<Route path="/admin" element={<AdminLayout />}>
    {/* Sub-halaman di bawah ini akan di-render di posisi tag <Outlet /> yang ada di AdminLayout */}
    <Route path="stok" element={<HalamanStok />} />
    <Route path="relawan" element={<HalamanRelawan />} />
</Route>
```

* Jika alamat URL dibuka `/admin/stok` $\rightarrow$ React Router memanggil komponen `AdminLayout`, lalu memasukkan `HalamanStok` ke dalam penampung `<Outlet />`.

---

## 3. Studi Kasus PMI: Kerangka Dashboard Utama Admin Panel

Mari kita bangun layout admin panel PMI Pringsewu lengkap dengan Sidebar kiri statis dan area konten kanan dinamis.

### Kode Contoh Lengkap:

```jsx
// src/components/DemoDashboardLayout.jsx
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';

// === 1. BINGKAI UTAMA: COMPONENT LAYOUT ===
const LayoutUtamaAdmin = () => {
    return (
        <div className="flex min-h-[300px] bg-slate-100 rounded-3xl overflow-hidden border border-slate-200">
            
            {/* SIDEBAR KIRI (Statis / Tidak Berubah) */}
            <aside className="w-48 bg-slate-900 text-slate-300 p-6 flex flex-col justify-between">
                <div className="space-y-6">
                    <div className="text-sm font-black text-red-500 uppercase tracking-widest">
                        PMI Pringsewu
                    </div>
                    <nav className="flex flex-col gap-2 text-xs font-bold">
                        <Link to="ringkasan" className="hover:text-white py-1 transition-colors">📊 Ringkasan</Link>
                        <Link to="suhu" className="hover:text-white py-1 transition-colors">❄ Sensor Suhu</Link>
                    </nav>
                </div>
                <div className="text-[10px] text-slate-500">v1.2.0-Prod</div>
            </aside>

            {/* AREA UTAMA KANAN (Dinamis) */}
            <div className="flex-1 flex flex-col">
                {/* Header Atas (Statis / Menetap) */}
                <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
                    <span className="text-xs font-black text-slate-400 uppercase">Dashboard Utama</span>
                    <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">Andi (Petugas)</span>
                </header>

                {/* AREA KONTEN TENGAH (BERUBAH-UBAH) */}
                <main className="p-6 flex-1">
                    {/* Tanda <Outlet /> adalah lubang tempat sub-halaman dimasukkan */}
                    <Outlet />
                </main>
            </div>

        </div>
    );
};

// === 2. SUB-HALAMAN (CHILD PAGES) ===
const SubRingkasan = () => (
    <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm text-sm">
        <h4 className="font-bold text-slate-800">Metrik Terkini</h4>
        <p className="text-xs text-slate-400 mt-1">Stok aman: 156 unit darah siap didistribusikan.</p>
    </div>
);

const SubSuhu = () => (
    <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm text-sm">
        <h4 className="font-bold text-slate-800">Suhu Kamar Dingin</h4>
        <p className="text-xs text-slate-400 mt-1">Status pendingin kulkas: 4.1°C (Aman-Stabil).</p>
    </div>
);

// === 3. KONFIGURASI ROUTING BERSARANG ===
function DemoDashboardLayout() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Rute induk dibungkus layout */}
                <Route path="/" element={<LayoutUtamaAdmin />}>
                    {/* Halaman default saat URL dibuka pertama kali (/) */}
                    <Route index element={<SubRingkasan />} />
                    
                    {/* Halaman anak (/ringkasan dan /suhu) */}
                    <Route path="ringkasan" element={<SubRingkasan />} />
                    <Route path="suhu" element={<SubSuhu />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default DemoDashboardLayout;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah struktur rute bersarang untuk dashboard RS Swasta di `src/components/RSPortalLayout.jsx`.
2. Buat komponen layout bernama `LayoutRS` yang menampilkan:
   * Header atas dengan warna hijau pekat (`bg-emerald-600`), bertuliskan **"Klinik Swasta Rekanan PMI"** berwarna putih.
   * Di dalam layout, siapkan tag `<Outlet />` untuk menampung sub-halaman di bawahnya.
3. Buat 2 sub-halaman:
   * Halaman `FormRequest`: Menampilkan teks `"Formulir Permintaan Darah CITO"`
   * Halaman `HistoryRequest`: Menampilkan teks `"Riwayat Pengajuan CITO"`
4. Daftarkan rute bersarang di mana `/rs` memanggil `LayoutRS`, sub-rute `/rs/minta` memanggil `FormRequest`, dan sub-rute `/rs/riwayat` memanggil `HistoryRequest`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```jsx
// src/components/RSPortalLayout.jsx
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';

// Layout Induk
const LayoutRS = () => {
    return (
        <div className="max-w-md mx-auto bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            {/* Header Hijau */}
            <header className="bg-emerald-600 p-4 text-white">
                <h1 className="text-sm font-black uppercase">Klinik Swasta Rekanan PMI</h1>
                <div className="flex gap-4 text-[10px] mt-2 font-bold text-emerald-100">
                    <Link to="minta" className="hover:text-white transition-colors">Ajukan CITO</Link>
                    <Link to="riwayat" className="hover:text-white transition-colors">Cek Status</Link>
                </div>
            </header>
            
            {/* Lubang outlet konten */}
            <main className="p-4 min-h-[100px]">
                <Outlet />
            </main>
        </div>
    );
};

// Anak 1
const FormRequest = () => <div className="text-xs font-semibold text-slate-700 bg-white p-4 rounded-xl border">Formulir Permintaan Darah CITO</div>;
// Anak 2
const HistoryRequest = () => <div className="text-xs font-semibold text-slate-700 bg-white p-4 rounded-xl border">Riwayat Pengajuan CITO</div>;

// Routing Setup
function RSPortalLayout() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/rs" element={<LayoutRS />}>
                    <Route index element={<FormRequest />} />
                    <Route path="minta" element={<FormRequest />} />
                    <Route path="riwayat" element={<HistoryRequest />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default RSPortalLayout;
```
*Mengapa komponen Outlet diletakkan di dalam LayoutRS?* Agar React Router tahu persis di koordinat tag mana ia harus menyisipkan sub-halaman `FormRequest` atau `HistoryRequest` saat menu navigasi diklik.
*Apa fungsi <Route index ... />?* Ini adalah halaman cadangan otomatis yang akan dimunculkan jika pengguna membuka alamat utama induk (`/rs`) tanpa menuliskan alamat sub-halaman di belakangnya.
