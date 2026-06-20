# Hari 84: Integrasi Fitur CITO Darurat Dashboard
## Memunculkan Lonceng Notifikasi & Animasi Berkedip Merah Saat Ada Permintaan CITO Masuk

Selamat datang di Hari 84! Hari ini kita akan mempelajari cara merancang **Fitur Indikator CITO Darurat** di halaman utama web admin panel.

Permintaan CITO adalah kondisi darurat medis di mana rumah sakit rekanan membutuhkan golongan darah tertentu dalam hitungan menit untuk menyelamatkan nyawa pasien kritis. Kita harus membuat indikator visual di website admin UDD PMI yang sangat mencolok (seperti bel alarm berkedip-kedip merah menyala) agar langsung disadari oleh mata petugas administrasi saat pertama kali masuk sistem.

---

## 1. Konsep Efek Animasi Pulsa Visual (Pulse Effect)
Untuk membuat elemen visual yang berkedip secara halus dan dinamis, kita menggunakan utility class **`animate-pulse`** atau **`animate-bounce`** bawaan Tailwind CSS.
*   **`animate-pulse`**: Mengubah opacity (transparansi) elemen naik-turun secara berkala (memudar lalu terang kembali secara berulang-ulang), menciptakan efek detak jantung darurat.
*   **`animate-bounce`**: Menggerakkan elemen melompat naik-turun (sangat cocok untuk ikon lonceng pemberitahuan).

---

## 2. Studi Kasus PMI: Banner Alarm CITO Lampung

Kita akan merancang komponen panel CITO darurat yang dinamis. Jika ada permintaan CITO aktif, tampilkan banner merah berkedip dengan alarm lonceng. Jika tidak ada permintaan, tampilkan indikator hijau tenang.

### Kode Contoh Lengkap:

```jsx
// src/components/AlarmCitoDarurat.jsx
import React, { useState, useEffect } from 'react';
import API from '../services/api'; // Axios instance
import { BellRing, CheckCircle, ShieldAlert } from 'lucide-react';

function AlarmCitoDarurat() {
  const [daftarCito, setDaftarCito] = useState([]);
  const [loading, setLoading] = useState(true);

  // Tarik data pengajuan CITO dari backend secara berkala
  const cekCitoTerbaru = async () => {
    try {
      const respon = await API.get('/permintaan/cito'); // Panggil API
      // Saring hanya permintaan CITO yang berstatus "MENUNGGU_PERSETUJUAN"
      const citoAktif = respon.data.data.filter(req => req.status === 'MENUNGGU_PERSETUJUAN');
      setDaftarCito(citoAktif);
    } catch (err) {
      console.warn("Gagal mengecek rute CITO:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cekCitoTerbaru();
    // Jalankan polling detektor CITO setiap 15 detik sekali
    const timer = setInterval(cekCitoTerbaru, 15000);
    return () => clearInterval(timer);
  }, []);

  if (loading) return null; // Sembunyikan layar loading agar tidak merusak visual utama

  const totalCitoDarurat = daftarCito.length;

  return (
    <div className="w-full max-w-md">
      
      {totalCitoDarurat > 0 ? (
        
        /* BANNER ALARM MERAH BERKEDIP (CITO AKTIF) */
        <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-5 shadow-sm space-y-4 animate-pulse">
          
          <div className="flex items-start gap-4">
            {/* Lonceng Darurat Melompat-lompat */}
            <div className="p-3 bg-red-600 text-white rounded-2xl animate-bounce">
              <BellRing className="w-6 h-6" />
            </div>
            
            <div className="space-y-1 flex-1">
              <span className="text-[10px] font-black text-red-600 tracking-wider">🚨 TINDAKAN DARURAT (CITO)</span>
              <h4 className="text-sm font-black text-slate-800">Ada {totalCitoDarurat} Permintaan Cito Masuk!</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Rumah sakit membutuhkan suplai darah darurat. Mohon periksa menu verifikasi dan setujui pengeluaran kantong segera.
              </p>
            </div>
          </div>

          {/* DAFTAR DENGAN NAMA RS */}
          <div className="bg-white/80 border border-red-100 rounded-2xl p-3 divide-y divide-slate-100 text-xs">
            {daftarCito.map((cito, index) => (
              <div key={cito.id || index} className="py-2 flex justify-between items-center">
                <span className="font-bold text-slate-700">{cito.namaRumahSakit}</span>
                <span className="bg-red-600 text-white font-black px-2 py-0.5 rounded text-[10px]">
                  Golongan {cito.golonganDarah} ({cito.jumlahKantong} Kantong)
                </span>
              </div>
            ))}
          </div>

        </div>

      ) : (
        
        /* BANNER INDIKATOR HIJAU TENANG (TIDAK ADA CITO) */
        <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-bold text-slate-700">Status Keadaan UDD</h4>
              <p className="text-[10px] text-slate-400">Tidak ada pengajuan CITO darurat aktif.</p>
            </div>
          </div>
          <span className="text-[9px] font-black text-emerald-600 bg-emerald-100/50 px-2 py-1 rounded-lg border border-emerald-100">
            KONDISI AMAN
          </span>
        </div>

      )}

    </div>
  );
}

export default AlarmCitoDarurat;
```

---

## 3. Latihan Soal Mandiri
1. Analisis penggunaan visual class `animate-pulse` pada kotak pembungkus banner CITO di atas.
2. Jelaskan perbedaan efek visual antara `animate-pulse` dan `animate-bounce` berdasarkan pengalaman pengguna (UX) untuk mendesain antarmuka sistem tanggap darurat medis.

---

## 4. Kunci Jawaban Soal & Penjelasan

### Analisis Perbedaan Efek Visual UX:
1.  **`animate-pulse` (Efek Detak Memudar)**:
    *   **Karakteristik**: Elemen berkedip perlahan secara statis di tempat dengan memainkan transparansi (*opacity*). Efek ini memberikan kesan **peringatan darurat berskala besar** (seperti lampu rotator mobil ambulans atau indikator bahaya di kokpit pesawat). Efek ini sangat cocok untuk membungkus area panel informasi agar mata pengguna langsung menoleh ke arah warna merah yang memudar-terang tanpa merasa terdistraksi secara berlebihan.
2.  **`animate-bounce` (Efek Melompat-lompat)**:
    *   **Karakteristik**: Elemen bergerak secara dinamis naik-turun menembus koordinat posisi fisik (gerakan melenting). Efek ini memberikan kesan **interaktivitas mainan / playful** atau pemicu klik tombol. Sangat cocok diterapkan pada ikon kecil seperti lonceng pemberitahuan untuk menarik perhatian fokus jempol/klik mouse agar segera memencet tombol verifikasi tersebut.
3.  **Kesimpulan Desain**: Menggabungkan keduanya (menggunakan `animate-pulse` pada kartu luar dan `animate-bounce` pada ikon dalam) menciptakan hierarki visual peringatan darurat medis yang sangat matang, premium, dan intuitif.
