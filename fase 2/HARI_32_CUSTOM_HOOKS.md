# Hari 32: Custom Hook di React
## Memisahkan Logika Bisnis (State & Fetching) dari Tampilan Antarmuka (UI)

Selamat datang di Hari 32! Hari ini kita mempelajari cara membuat **Custom Hook**. Custom Hook adalah taktik memisahkan baris kode logika yang panjang (seperti menghitung sisa stok, memasang interval timer, memicu fetch API) keluar dari komponen visual Anda.

Dengan menggunakan Custom Hook, file tampilan UI Anda hanya fokus pada kode desain CSS/Tailwind, sehingga menjadi sangat pendek, bersih, dan mudah dibaca oleh tim lain.

---

## 1. Apa itu Custom Hook?

### 💡 Analogi Dunia Nyata: "Mesin Dispenser Air Minum"
Bayangkan Anda ingin minum segelas air dingin di ruang tunggu kantor PMI.
* **Cara Berantakan (Tanpa Custom Hook)**: Di dalam cangkir gelas Anda, Anda memasang sendiri kabel listrik, kompresor pendingin, tangki air logam, pipa penyaring, dan selang air. Gelas Anda menjadi sangat berat, rumit, dan berbahaya.
* **Cara Bersih (Dengan Custom Hook)**: Semua kabel listrik, pipa penyaring, dan tangki pendingin dimasukkan ke dalam boks dispenser besar yang berdiri di pojok ruangan. Gelas Anda tetaplah gelas kosong yang bersih. Setiap kali butuh air dingin, gelas Anda cukup menekan tombol dispenser: *"Tolong kucurkan air dingin"* (`useDispenser()`).

Di React, dispenser itu adalah **Custom Hook**. Ia menampung state, event handler, dan useEffect di dalamnya, lalu hanya mengembalikan data matang dan tombol pemicunya keluar untuk ditangkap oleh gelas (komponen visual UI).

Aturan penulisan Custom Hook:
* Nama fungsi wajib diawali dengan kata kunci **`use`** (contoh: `useBloodStock`, `useTimer`).

---

## 2. Studi Kasus PMI: Membuat Custom Hook `useBloodStock`

Biasanya untuk memantau stok darah, kita perlu mendeklarasikan state stok, state loading, memicu useEffect untuk mengambil data awal, dan membuat fungsi penambah/pengurang stok. Jika semua ditaruh di file UI, kodenya akan sangat panjang.

Mari kita bungkus logika tersebut ke dalam Custom Hook `useBloodStock`.

### Langkah 1: Tulis Custom Hook (File Logika Murni)

```jsx
// src/hooks/useBloodStock.js
import { useState, useEffect } from 'react';

// Custom Hook diawali kata 'use'
export function useBloodStock(stokAwal = 50) {
    const [stok, setStok] = useState(stokAwal);
    const [loading, setLoading] = useState(true);

    // Simulasi pengambilan data awal dari sensor kulkas saat web dimuat
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    // Fungsi manipulasi data stok
    const tambahStok = (jumlah = 1) => {
        setStok(prev => prev + jumlah);
    };

    const kurangiStok = (jumlah = 1) => {
        setStok(prev => Math.max(0, prev - jumlah));
    };

    const isKritis = stok < 10;

    // Mengembalikan data matang dan fungsi tombol keluar agar bisa dipakai komponen UI
    return { stok, loading, tambahStok, kurangiStok, isKritis };
}
```

### Langkah 2: Gunakan di Komponen Tampilan (File Desain UI yang Bersih)

```jsx
// src/components/DashboardStokBersih.jsx
import { useBloodStock } from '../hooks/useBloodStock';

function DashboardStokBersih() {
    // Panggil dispenser logika kita!
    const { stok, loading, tambahStok, kurangiStok, isKritis } = useBloodStock(12);

    if (loading) {
        return <div className="text-xs text-slate-400 italic">Mengontak Kulkas...</div>;
    }

    return (
        <div className="max-w-xs bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
            <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Logistik UDD</p>
                <h3 className="text-lg font-bold text-slate-800">Persediaan Darah O</h3>
            </div>

            {/* Nilai Stok Dinamis */}
            <div className="text-3xl font-black font-mono">
                {stok} <span className="text-xs text-slate-400 font-semibold">Kantong</span>
            </div>

            {/* Indikator Status Kritis */}
            {isKritis ? (
                <div className="text-[10px] font-black text-red-600 bg-red-50 border border-red-100 px-2 py-1 rounded text-center">
                    🚨 STOK KRITIS! SEGERA HUBUNGI DONATUR
                </div>
            ) : (
                <div className="text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded text-center">
                    ✓ PERSERDIAAN AMAN
                </div>
            )}

            {/* Tombol Aksi */}
            <div className="flex gap-2 text-xs font-bold">
                <button 
                    onClick={() => tambahStok(5)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 py-2 rounded-xl transition-colors"
                >
                    +5 Masuk
                </button>
                <button 
                    onClick={() => kurangiStok(1)}
                    className="flex-1 bg-red-50 text-red-600 hover:bg-red-100 py-2 rounded-xl transition-colors"
                >
                    -1 Keluar
                </button>
            </div>
        </div>
    );
}

export default DashboardStokBersih;
```

---

## 3. Latihan Soal Mandiri
1. Buatlah Custom Hook bernama `useStatusPintu` di `src/hooks/useStatusPintu.js`.
2. Di dalamnya, kelola state boolean `apakahTerbuka` (default `false`).
3. Buat fungsi `bukaPintu()`, `kunciPintu()`, dan status teks `alarmBunyi` (bernilai `true` jika pintu terbuka lebih dari `5 detik`). Petunjuk: gunakan `setTimeout` di dalam `useEffect` yang mengamati perubahan state `apakahTerbuka`.
4. Kembalikan variabel-variabel tersebut dan tunjukkan cara memakainya di komponen visual tombol kulkas cold-chain.

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// src/hooks/useStatusPintu.js
import { useState, useEffect } from 'react';

export function useStatusPintu() {
    const [apakahTerbuka, setApakahTerbuka] = useState(false);
    const [alarmBunyi, setAlarmBunyi] = useState(false);

    useEffect(() => {
        let timerAlert;
        
        if (apakahTerbuka) {
            // Pasang alarm jika pintu terbuka didiamkan selama 5 detik
            timerAlert = setTimeout(() => {
                setAlarmBunyi(true);
            }, 5000);
        } else {
            // Matikan alarm jika pintu ditutup kembali
            setAlarmBunyi(false);
        }

        // Cleanup timer saat state berubah
        return () => clearTimeout(timerAlert);
    }, [apakahTerbuka]);

    const bukaPintu = () => setApakahTerbuka(true);
    const tutupPintu = () => setApakahTerbuka(false);

    return { apakahTerbuka, alarmBunyi, bukaPintu, tutupPintu };
}
```

```jsx
// Cara pakai di komponen UI
import { useStatusPintu } from '../hooks/useStatusPintu';

function PanelPintuKulkas() {
    const { apakahTerbuka, alarmBunyi, bukaPintu, tutupPintu } = useStatusPintu();

    return (
        <div className={`p-6 rounded-2xl border max-w-xs transition-colors ${
            alarmBunyi ? 'bg-red-50 border-red-200 text-red-700 animate-pulse' : 'bg-white border-slate-200'
        }`}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Keamanan Kulkas</h4>
            <p className="text-sm font-semibold mt-2">
                Status: {apakahTerbuka ? "TERBUKA (Batas 5s)" : "TERTUTUP"}
            </p>
            
            {alarmBunyi && <p className="text-[10px] font-black text-red-600 mt-1">🚨 ALARM: PINTU TERBUKA TERLALU LAMA!</p>}
            
            <div className="flex gap-2 mt-4 text-xs font-bold">
                <button onClick={bukaPintu} className="bg-slate-100 p-2 rounded-xl flex-1">Buka</button>
                <button onClick={tutupPintu} className="bg-slate-900 text-white p-2 rounded-xl flex-1">Tutup</button>
            </div>
        </div>
    );
}
```
*Mengapa kita butuh cleanup return () => clearTimeout(...)?* Jika pintu dibuka lalu ditutup kembali pada detik ke-3, kita harus membatalkan timer 5 detik yang sedang berjalan di memori. Jika tidak dibatalkan, alarm akan tetap berbunyi di detik ke-5 padahal pintu sudah ditutup. Fungsi cleanup bertugas mematikan antrean timer lama tersebut.
*Apa keuntungan file UI menggunakan Custom Hook?* Komponen `PanelPintuKulkas` tidak memiliki kode logika `setTimeout` atau `useEffect` sama sekali di dalamnya, kodenya sangat pendek, rapi, dan murni fokus pada penggambaran kotak UI.
