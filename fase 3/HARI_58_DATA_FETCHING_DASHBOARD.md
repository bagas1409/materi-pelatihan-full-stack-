# Hari 58: Data Fetching Riil di Admin Panel
## Mengganti Data Dashboard Statis dengan Data Riil dari Database melalui API

Selamat datang di Hari 58! Hari ini kita akan mempelajari cara melakukan **Data Fetching Riil** (penarikan data asli) di halaman dashboard.

Hingga saat ini, halaman dashboard kita masih menggunakan data palsu yang ditulis langsung di dalam file komponen React (hardcoded). Kita akan belajar cara menarik data riil dari database (lewat API yang telah dibuat) saat halaman dashboard pertama kali dibuka oleh pengguna.

---

## 1. Siklus Hidup Penarikan Data (Data Fetching Life Cycle)

### 💡 Analogi Dunia Nyata: "Pelayan Menyiapkan Meja Prasmanan"
Bayangkan Anda adalah pramusaji di ruang makan donor darah PMI.
1. **Layar Kosong (Loading)**: Saat tamu baru datang duduk di kursi, meja dalam keadaan kosong melompong. Anda memasang papan kecil bertuliskan *"Sedang Menyiapkan Makanan..."* (**State `loading = true`**).
2. **Berjalan ke Dapur (Request API)**: Anda berjalan masuk ke dapur belakang (Backend database) untuk mengambil sepiring nasi dan sayuran matang.
3. **Menyajikan Makanan (Render Data)**: Anda kembali ke meja tamu, menaruh piring makanan hangat di meja, dan menyingkirkan papan bertuliskan sedang menyiapkan tadi (**State `loading = false`** dan menyimpan makanan di **State `data`**). Tamu pun bisa makan dengan nikmat.

Di React, siklus ini ditangani menggunakan kombinasi **`useState`** (menyimpan data & status loading) dan **`useEffect`** (pemicu otomatis untuk berjalan ke dapur backend saat layar selesai dimuat).

---

## 2. Struktur Dasar Data Fetching di React
```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
    // Jalankan fungsi penarikan data ke backend
    ambilDataDariServer();
}, []); // Array kosong = hanya berjalan 1 kali di awal
```

---

## 3. Studi Kasus PMI: Halaman Pemantau Stok Darah Cabang

Kita akan membuat komponen Dashboard Stok yang akan memanggil API `/api/stok` menggunakan Axios Instance `API` yang secara otomatis menyisipkan token keamanan JWT.

### Kode Contoh Lengkap:

```jsx
// src/components/DashboardStokRiil.jsx
import React, { useState, useEffect } from 'react';
import API from '../services/api'; // Axios instance ber-JWT
import { Droplet, AlertCircle, RefreshCw } from 'lucide-react';

function DashboardStokRiil() {
    const [daftarStok, setDaftarStok] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pesanError, setPesanError] = useState("");

    // Fungsi untuk menarik data dari API backend
    const muatDataStok = async () => {
        setLoading(true);
        setPesanError("");
        try {
            // Tembak API backend
            const respon = await API.get('/stok');
            
            // Simpan data sukses ke state
            setDaftarStok(respon.data.data);
        } catch (error) {
            console.error("Gagal menarik data stok:", error);
            setPesanError("Gagal mengambil data dari server. Pastikan koneksi backend aktif.");
        } finally {
            setLoading(false);
        }
    };

    // Pemicu otomatis jalankan fungsi di atas saat komponen pertama kali terbit di layar
    useEffect(() => {
        muatDataStok();
    }, []);

    // 1. Tampilan Loading (Papan sedang menyiapkan)
    if (loading) {
        return (
            <div className="flex items-center gap-2 text-xs text-slate-400 italic p-6">
                <RefreshCw className="w-4 h-4 animate-spin text-red-500" />
                <span>Menghubungi kulkas penyimpanan UDD...</span>
            </div>
        );
    }

    // 2. Tampilan Error jika server mati
    if (pesanError) {
        return (
            <div className="p-6 max-w-sm bg-red-50 border border-red-100 rounded-2xl flex gap-3 text-red-700 text-xs">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <div>
                    <p className="font-bold">Gangguan Sistem</p>
                    <p className="mt-1 leading-relaxed">{pesanError}</p>
                </div>
            </div>
        );
    }

    // 3. Tampilan Utama data berhasil terbit
    return (
        <div className="max-w-sm bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
                <div>
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Data Riil Database</span>
                    <h3 className="text-base font-black text-slate-800">Persediaan Darah Lampung</h3>
                </div>
                <button 
                    onClick={muatDataStok}
                    className="p-2 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                    <RefreshCw className="w-4 h-4 text-slate-400" />
                </button>
            </div>

            {/* Grid List Stok */}
            <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                {daftarStok.map((item, idx) => (
                    <div 
                        key={item.id || idx} 
                        className="p-4 border border-slate-100 rounded-2xl bg-slate-50 flex items-center justify-between"
                    >
                        <div className="space-y-1">
                            <p className="text-[10px] text-slate-400">Golongan {item.golonganDarah}</p>
                            <p className="text-xl font-black font-mono text-slate-800">{item.jumlah}</p>
                        </div>
                        <div className="p-2 bg-red-100/55 text-red-600 rounded-xl">
                            <Droplet className="w-5 h-5 fill-current" />
                        </div>
                    </div>
                ))}
            </div>

            {daftarStok.length === 0 && (
                <p className="text-center text-[10px] text-slate-400 italic">Tidak ada persediaan darah tercatat saat ini.</p>
            )}
        </div>
    );
}

export default DashboardStokRiil;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah halaman daftar relawan bernama `DaftarRelawanRiil.jsx`.
2. Lakukan data fetching ke API GET `/api/relawan` menggunakan `useEffect` dan `useState`.
3. Tampilkan list nama relawan beserta golongan darahnya dalam bentuk list visual rapi menggunakan styling Tailwind.
4. Tampilkan tulisan loader pembuka saat data sedang ditarik.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode komponen solusi yang benar:

```jsx
// src/components/DaftarRelawanRiil.jsx
import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { Users, UserCheck } from 'lucide-react';

function DaftarRelawanRiil() {
    const [listRelawan, setListRelawan] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const ambilData = async () => {
            try {
                const respon = await API.get('/relawan');
                setListRelawan(respon.data.data);
            } catch (err) {
                console.error("Gagal mengambil data relawan:", err);
            } finally {
                setLoading(false);
            }
        };
        ambilData();
    }, []);

    if (loading) {
        return <div className="text-xs text-slate-400 italic p-6">Memuat database relawan...</div>;
    }

    return (
        <div className="max-w-xs bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Users className="w-5 h-5 text-purple-600" />
                <h4 className="text-xs font-bold text-slate-800">Daftar Relawan Aktif</h4>
            </div>

            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1 text-xs">
                {listRelawan.map((relawan) => (
                    <div key={relawan.id} className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <UserCheck className="w-4 h-4 text-emerald-600" />
                            <span className="font-semibold text-slate-700">{relawan.nama}</span>
                        </div>
                        <span className="bg-red-600 text-white font-black px-1.5 py-0.5 rounded text-[10px]">
                            {relawan.golongan}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DaftarRelawanRiil;
```
*Mengapa array dependency di dalam useEffect diisi tanda kurung siku kosong ([])?:* Karena kurung siku kosong bertindak sebagai instruksi bagi React untuk **hanya menjalankan fungsi efek tersebut sekali saja** yaitu sesaat setelah komponen berhasil dipasang di layar browser (component did mount). Jika kita lupa memasang kurung siku kosong, fungsi penarikan data akan memicu re-render tiada henti (infinite loop) yang bisa memacetkan browser dan server Anda.
*Apa fungsi catch(error) pada penarikan data?:* Catch block bertugas mengantisipasi jika terjadi kegagalan jaringan internet atau server backend mati tiba-tiba, agar layar website tidak pecah/blank putih, melainkan menampilkan informasi error yang ramah di mata pengguna.
