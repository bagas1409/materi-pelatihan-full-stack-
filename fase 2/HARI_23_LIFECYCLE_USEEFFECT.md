# Hari 23: Lifecycle Komponen & Hook (useEffect)
## Studi Kasus: Mengambil Data Stok Darah Berkala via Timer Interval

Selamat datang di Hari 23! Hari ini kita akan mempelajari **useEffect** — Hook yang paling sering memicu kebingungan bagi pemula, namun sangat penting untuk mengendalikan efek samping (*side effects*) seperti pemanggilan data internet (API) atau memasang timer otomatis.

---

## 1. Apa itu Lifecycle (Siklus Hidup) Komponen?
Sama seperti manusia, komponen React juga memiliki siklus hidup:
1. **Lahir (Mounting / Mount)**: Komponen pertama kali muncul di layar browser.
2. **Berubah (Updating / Update)**: Komponen mendapat nilai props baru atau state-nya diubah.
3. **Mati (Unmounting / Unmount)**: Komponen dihapus dari layar (pindah ke halaman lain).

Fungsi `useEffect` memungkinkan kita "menyisipkan" perintah yang akan berjalan otomatis pada fase-fase siklus tersebut.

---

## 2. Cara Menulis `useEffect`
```javascript
import { useEffect } from 'react';
```

Sintaks dasar:
```jsx
useEffect(() => {
    // Jalankan kode efek di sini
    
    return () => {
        // (Opsional) Jalankan kode pembersihan di sini saat komponen mati
    };
}, [daftarDependency]);
```

### 3 Jenis Kunci Array Dependency:
* **`[]` (Kosong)**: Efek hanya berjalan **satu kali** di awal ketika komponen baru lahir (sangat cocok untuk mengambil data dari server pertama kali).
* **`[variabel]` (Ada isinya)**: Efek akan berjalan di awal, lalu akan berjalan lagi **setiap kali** nilai `variabel` tersebut berubah.
* **Tidak ditulis sama sekali**: Efek berjalan **setiap kali** komponen melakukan re-render (dihindari karena memboroskan RAM).

---

## 3. Studi Kasus PMI: Monitoring Stok Darah Berkala (Auto-Refresh)
Dalam sistem monitoring UDD PMI, petugas ingin stok darah di layar ter-update otomatis secara real-time setiap `5 detik` tanpa mengklik tombol refresh manual.

### Kode Contoh:
```jsx
// src/components/RealtimeStockPanel.jsx
import { useState, useEffect } from 'react';

function RealtimeStockPanel() {
    const [stokO, setStokO] = useState(42);
    const [apakahLoading, setApakahLoading] = useState(true);

    // 1. useEffect berjalan pertama kali untuk simulasi fetching data awal
    useEffect(() => {
        console.log("Halaman termuat. Membuka koneksi ke sensor kulkas...");
        
        // Simulasi delay ambil data dari internet selama 1.5 detik
        const timerAwal = setTimeout(() => {
            setApakahLoading(false);
        }, 1500);

        // 2. Pasang interval refresh berkala setiap 5 detik
        const intervalRefresh = setInterval(() => {
            console.log("Melakukan sinkronisasi ulang data stok...");
            
            // Simulasi pergerakan naik turun stok darah O secara acak
            setStokO((stokSebelumnya) => {
                const perubahan = Math.random() > 0.5 ? 1 : -1;
                return Math.max(0, stokSebelumnya + perubahan);
            });
        }, 5000);

        // 3. FUNGSI PEMBERSIHAN (Clean Up)
        // Wajib dijalankan agar interval dimatikan saat user menutup halaman ini
        return () => {
            console.log("Menutup koneksi sensor kulkas. Pembersihan memori...");
            clearTimeout(timerAwal);
            clearInterval(intervalRefresh);
        };
    }, []); // Array kosong = hanya pasang di awal

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 max-w-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                    Golongan Darah O (Real-time)
                </h3>
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
            </div>

            {apakahLoading ? (
                <p className="text-sm text-gray-500 italic">Menghubungkan ke UDD Server...</p>
            ) : (
                <div>
                    <div className="text-5xl font-black text-gray-900 mb-2">{stokO}</div>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                        Terakhir di-sync otomatis (5 detik sekali)
                    </p>
                </div>
            )}
        </div>
    );
}

export default RealtimeStockPanel;
```

---

## 4. Latihan Soal
1. Buatlah sebuah komponen bernama `SuhuLogger` di dalam file `src/components/SuhuLogger.jsx`.
2. Deklarasikan state bernama `suhu` dengan nilai awal `4`.
3. Gunakan `useEffect` dengan array dependency `[suhu]`. 
4. Di dalam `useEffect` tersebut, cetak tulisan ke console: **"LOG: Suhu kulkas berubah menjadi: [suhu] derajat."** menggunakan `console.log`.
5. Buat tombol di layar untuk menaikkan suhu sebesar `1` derajat. Perhatikan konsol log browser Anda setiap kali suhu bertambah!

---

## 5. Kunci Jawaban Soal
```jsx
// src/components/SuhuLogger.jsx
import { useState, useEffect } from 'react';

function SuhuLogger() {
    const [suhu, setSuhu] = useState(4);

    // useEffect memantau perubahan variabel suhu
    useEffect(() => {
        console.log(`LOG: Suhu kulkas berubah menjadi: ${suhu} derajat.`);
    }, [suhu]); // Setiap kali suhu berubah, trigger console.log

    return (
        <div className="max-w-xs bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase mb-2">Monitor Sensor</h3>
            <div className="text-3xl font-black text-gray-900 mb-4">{suhu} °C</div>
            
            <button
                onClick={() => setSuhu(suhu + 1)}
                className="bg-slate-100 hover:bg-slate-200 text-gray-700 text-xs font-bold py-2 px-4 rounded-xl w-full"
            >
                🔥 Naikkan Suhu 1 Derajat
            </button>
        </div>
    );
}

export default SuhuLogger;
```
