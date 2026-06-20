# Hari 83: Sinkronisasi Data Real-time dengan Polling Mekanisme
## Memastikan Stok Darah di Dashboard Ter-update Otomatis Jika Ada Transaksi Baru

Selamat datang di Hari 83! Hari ini kita akan mempelajari cara menyinkronkan data antara database backend dan visual frontend secara berkala menggunakan teknik **Polling Mekanisme** di React.

Bayangkan petugas administrasi di UDD sedang duduk menatap layar monitor dashboard utama.
*   **Tanpa Real-time**: Jika ada data donor masuk di lapangan, angka stok di monitor dashboard **tidak akan berubah** sampai petugas menekan tombol refresh manual (F5) pada keyboard. Hal ini memperlambat respon medis jika ada stok kritis.
*   **Dengan Polling**: Dashboard secara otomatis bertindak seperti alarm berkala, berbisik ke server backend setiap beberapa detik sekali untuk bertanya *"Apakah ada update angka stok baru?"* tanpa mengganggu pandangan mata petugas admin.

---

## 1. Konsep Polling Mekanisme (Interval HTTP)

### 💡 Analogi Dunia Nyata: "Dokter Jaga Bertanya Tiap 30 Detik"
Bayangkan Anda adalah dokter di ruang rawat darurat PMI yang menjaga pasien kritis.
*   **WebSockets (Kabel Telepon Terbuka)**: Anda menempelkan kabel walkie-talkie menyala di telinga Anda terus-menerus. Sangat boros baterai, namun info langsung terkirim dalam mili-detik. (Butuh konfigurasi server Socket.io yang rumit).
*   **Polling (Dokter Bertanya Berkala)**: Anda duduk di kursi Anda. Setiap 30 detik sekali, Anda mendatangi ranjang pasien untuk melirik monitor tensi darah, lalu kembali duduk. Proses ini dilakukan berulang-ulang secara disiplin. (Sederhana, handal, dan mudah diprogram).

Di React, kita mewujudkan sistem Polling ini menggunakan kombinasi fungsi JavaScript bawaan **`setInterval`** di dalam hook **`useEffect`**.

---

## 2. Studi Kasus PMI: Polling Dashboard Persediaan Stok UDD

Kita akan membuat dashboard pemantau yang secara otomatis me-refresh database stok darah setiap **10 detik sekali** secara hening di latar belakang layar.

### Kode Contoh Lengkap:

```jsx
// src/components/MonitorStokRealtime.jsx
import React, { useState, useEffect } from 'react';
import API from '../services/api'; // Axios instance kita
import { RefreshCw, Activity } from 'lucide-react';

function MonitorStokRealtime() {
  const [stokKritis, setStokKritis] = useState(0);
  const [loadingAwal, setLoadingAwal] = useState(true);
  const [detikTersisa, setDetikTersisa] = useState(10);

  // 1. Fungsi penarik data
  const ambilUpdateStokTerbaru = async () => {
    try {
      const respon = await API.get('/stok');
      
      // Hitung jumlah golongan darah yang stoknya di bawah 10 kantong
      const kritisList = respon.data.data.filter(item => item.jumlah < 10);
      setStokKritis(kritisList.length);
      
    } catch (err) {
      console.warn("Gagal sinkronisasi data:", err.message);
    } finally {
      setLoadingAwal(false);
    }
  };

  // 2. Loop Utama Polling & Hitung Mundur Visual
  useEffect(() => {
    // Tarik data pertama kali saat layar dibuka
    ambilUpdateStokTerbaru();

    // Set interval untuk me-refresh data setiap 10 detik sekali (10000 ms)
    const intervalDapurAPI = setInterval(() => {
      ambilUpdateStokTerbaru();
      setDetikTersisa(10); // Reset hitung mundur detik
    }, 10000);

    // Hitung mundur visual per 1 detik hanya untuk variasi timer di layar
    const intervalVisualDetik = setInterval(() => {
      setDetikTersisa(prev => (prev > 1 ? prev - 1 : 10));
    }, 1000);

    // CLEANUP FUNCTION: Menghancurkan alarm interval saat halaman ditutup
    return () => {
      clearInterval(intervalDapurAPI);
      clearInterval(intervalVisualDetik);
    };
  }, []);

  if (loadingAwal) {
    return <div className="text-xs text-slate-400 p-6">Menghubungkan sensor real-time...</div>;
  }

  return (
    <div className="max-w-xs bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
      
      {/* HEADER MONITOR */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-emerald-500 animate-pulse" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Sync Engine</span>
        </div>
        <span className="text-[9px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
          Refresh in {detikTersisa}s
        </span>
      </div>

      {/* TAMPILAN INFORMASI UTAMA */}
      <View style={{ marginTop: 8 }}>
        <p className="text-xs font-bold text-slate-500">Golongan Darah Status Kritis</p>
        <div className="flex items-baseline gap-2 mt-2">
          <h2 className="text-3xl font-black text-slate-800">{stokKritis}</h2>
          <span className="text-xs text-slate-400 font-bold">Golongan</span>
        </div>
      </View>

      {/* NOTIFIKASI ALARM KUNING */}
      {stokKritis > 0 ? (
        <div className="p-3 bg-red-50 border border-red-100 rounded-2xl text-[10px] leading-relaxed text-red-700 font-bold">
          ⚠️ Ada {stokKritis} golongan darah dengan stok kritis di bawah 10 kantong! Segera kirim sinyal CITO.
        </div>
      ) : (
        <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl text-[10px] leading-relaxed text-emerald-700 font-bold">
          ✓ Semua persediaan golongan darah dalam batas aman logistik.
        </div>
      )}

    </div>
  );
}

// Helper View murni agar tidak merusak format React web
const View = ({ children, style }) => <div style={style}>{children}</div>;

export default MonitorStokRealtime;
```

---

## 3. Latihan Soal Mandiri
1. Analisis kode cleanup `clearInterval` di dalam blok return `useEffect` di atas.
2. Mengapa membersihkan interval waktu (`clearInterval`) wajib disertakan saat layar ditutup?
3. Sebutkan bencana performa apa yang akan terjadi pada memori CPU komputer petugas PMI jika kita melupakan fungsi pembersih tersebut.

---

## 4. Kunci Jawaban Soal & Penjelasan

### Jawaban Analitis Performa Frontend:
1.  **Fungsi Cleanup `clearInterval`**: Fungsi return di dalam `useEffect` bertindak sebagai pembersih sampah (*Garbage Collector*) sesaat sebelum komponen dihapus dari DOM (*component will unmount*).
2.  **Bencana Jika Dilupakan (Memory Leak)**: Jika petugas berpindah-pindah rute halaman (misal: masuk menu stok $\rightarrow$ masuk menu profil $\rightarrow$ masuk menu stok lagi), React akan membuat alarm interval pemanggil API yang baru tanpa mematikan alarm interval lama yang masih berdering di latar belakang.
3.  **Dampak Fatal**: Dalam waktu beberapa menit, browser web akan menampung ratusan alarm interval hantu yang berjalan paralel bersamaan. Browser akan menembak request HTTP ke server backend sebanyak jutaan kali per detik secara gila-gilaan, mengakibatkan CPU komputer petugas menjadi 100% melambat (kipas berputar bising/layar hang membeku) dan server backend kita akan roboh akibat kebanjiran request buatan kita sendiri.
