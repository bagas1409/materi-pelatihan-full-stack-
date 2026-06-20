# Hari 21: Reaktivitas dengan State (useState)
## Studi Kasus: Tombol Pencatatan Pemakaian Internal Transfusi Darah RS

Selamat datang di Hari 21! Hari ini kita akan mempelajari salah satu pilar terpenting di React: **State (Keadaan/Data Hidup)** menggunakan Hook `useState`.

---

## 1. Apa itu State?
Bayangkan Anda menjaga lemari es penyimpanan darah di UDD PMI. Anda membawa papan tulis kecil untuk menulis jumlah stok darah O saat ini.
* Jika ada 1 kantong darah keluar untuk dikirim ke rumah sakit, Anda menghapus angka lama di papan tulis, lalu menuliskan angka baru yang berkurang.
* Di React, papan tulis interaktif yang nilainya bisa dihapus dan ditulis ulang ini disebut **State**. 
* Ketika nilai State berubah, React akan langsung **menggambar ulang (re-render)** tampilan layar yang menggunakan angka tersebut secara otomatis dan instan!

*Perbedaan dengan variabel biasa:* Variabel biasa (`let x = 10`) jika diubah nilainya tidak akan memicu React untuk menggambar ulang layar. Tampilan Anda akan terlihat membeku atau macet.

---

## 2. Cara Menggunakan `useState`
Untuk menggunakan State, kita wajib mengimpor fungsi `useState` dari library React:

```jsx
import { useState } from 'react';
```

Sintaks penulisan `useState` menggunakan teknik destructuring array:
```jsx
const [namaState, fungsiPengubahState] = useState(nilaiAwal);
```

* **`namaState`**: Variabel pembaca nilai saat ini (contoh: `stok`).
* **`fungsiPengubahState`**: Fungsi khusus untuk mengubah nilai state tersebut (contoh: `setStok`). Kita tidak boleh mengubah state secara langsung (`stok = 5` adalah **HARAM**). Kita harus menggunakan `setStok(5)`.
* **`nilaiAwal`**: Angka atau data pertama kali sebelum diubah (contoh: `100`).

---

## 3. Studi Kasus PMI: Pencatatan Transfusi Darah Pasien RS
Mari kita buat sebuah panel simulasi di mana perawat rumah sakit swasta dapat memantau stok darah A cadangan miliknya dan menekan tombol untuk mencatat pemakaian darah saat transfusi pasien berlangsung.

### Kode Contoh:
```jsx
// src/components/TransfusiTracker.jsx
import { useState } from 'react';

function TransfusiTracker() {
    // 1. Deklarasi state stok darah A awal bernilai 15 kantong
    const [stokDarahA, setStokDarahA] = useState(15);
    
    // State untuk mencatat berapa kali tombol diklik
    const [totalTerpakai, setTotalTerpakai] = useState(0);

    // 2. Fungsi penangan klik tombol
    const handleKurangiStok = () => {
        if (stokDarahA > 0) {
            setStokDarahA(stokDarahA - 1);       // Kurangi stok di papan tulis
            setTotalTerpakai(totalTerpakai + 1); // Tambah jumlah pemakaian
        } else {
            alert("Peringatan: Stok darah darurat di lemari es kosong!");
        }
    };

    const handleResetStok = () => {
        setStokDarahA(15);
        setTotalTerpakai(0);
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 max-w-sm">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">
                Stok Darah A (RS Swasta)
            </h3>
            
            {/* Tampilan angka dinamis yang akan update otomatis */}
            <div className="text-4xl font-black text-gray-900 mb-4">
                {stokDarahA} <span className="text-sm font-semibold text-gray-400">Kantong</span>
            </div>

            <p className="text-xs text-gray-500 mb-6">
                Total darah terpakai hari ini: <span className="font-bold text-red-600">{totalTerpakai} Kantong</span>
            </p>

            {/* Tombol interaktif */}
            <div className="flex gap-2">
                <button
                    onClick={handleKurangiStok}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                >
                    🩸 Catat Transfusi
                </button>
                
                <button
                    onClick={handleResetStok}
                    className="bg-slate-100 hover:bg-slate-200 text-gray-600 text-xs font-bold py-2.5 px-3 rounded-xl transition-colors"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

export default TransfusiTracker;
```

---

## 4. Latihan Soal
1. Buatlah sebuah komponen bernama `KulkasAlaram` di dalam file `src/components/KulkasAlaram.jsx`.
2. Deklarasikan state baru bernama `apakahKunciTerbuka` dengan nilai awal boolean `false` (pintu kulkas terkunci).
3. Buat tombol yang jika diklik akan mengubah status pintu kulkas tersebut secara bergantian (jika `true` menjadi `false`, jika `false` menjadi `true`). Trik: gunakan operator NOT (`!apakahKunciTerbuka`).
4. Tampilkan status pintu tersebut di layar berupa teks: **"Status Pintu: TERKUNCI"** (warna merah jika terkunci) atau **"Status Pintu: TERBUKA"** (warna hijau jika terbuka).

---

## 5. Kunci Jawaban Soal
```jsx
// src/components/KulkasAlaram.jsx
import { useState } from 'react';

function KulkasAlaram() {
    const [apakahKunciTerbuka, setApakahKunciTerbuka] = useState(false);

    const togglePintu = () => {
        setApakahKunciTerbuka(!apakahKunciTerbuka);
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 max-w-sm">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                Suhu & Pengunci Cold-Chain
            </h3>

            <div className="mb-6">
                <span>Status Pintu: </span>
                {apakahKunciTerbuka ? (
                    <span className="text-emerald-600 font-bold">TERBUKA</span>
                ) : (
                    <span className="text-red-600 font-bold">TERKUNCI</span>
                )}
            </div>

            <button
                onClick={togglePintu}
                className={`w-full text-xs font-bold py-2.5 px-4 rounded-xl transition-colors ${
                    apakahKunciTerbuka
                        ? 'bg-red-50 text-red-600 hover:bg-red-100'
                        : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                }`}
            >
                {apakahKunciTerbuka ? "🔒 Kunci Pintu Kulkas" : "🔓 Buka Pintu Kulkas"}
            </button>
        </div>
    );
}

export default KulkasAlaram;
```
