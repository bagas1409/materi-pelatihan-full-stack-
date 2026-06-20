# Hari 23.1: Siklus Sikap useEffect & Fungsi Pembersih (Cleanup Function)
## Mencegah Kebocoran Memori & Menghentikan Timer Latar Belakang Saat Halaman Web Ditutup

Selamat datang di Hari 23.1! Ini adalah materi tambahan penting untuk menguasai pengelolaan efek samping (*side effects*) di React secara profesional.

Di Hari 23, Anda telah belajar cara menarik data berkala menggunakan hook `useEffect`. Namun, ada satu bagian rahasia dari `useEffect` yang sering dilewatkan developer pemula, yaitu **Fungsi Pembersih (Cleanup Function)** yang ditulis di bagian `return` di dalam efek. Mari kita pelajari mengapa fungsi ini sangat krusial bagi kesehatan memori RAM web kita.

---

## 1. Mengapa Efek Samping Butuh Pembersih?

### 💡 Analogi Dunia Nyata: "Menyewa Lapangan Futsal & Merapikan Bola"
Bayangkan Anda menyewa lapangan futsal umum untuk mengadakan kegiatan simulasi pertolongan pertama PMI.
*   **Akses Efek (`useEffect`)**: Anda masuk ke lapangan, membentangkan puluhan matras tandu medis, dan menaruh puluhan bola karet di lantai untuk simulasi penyelamatan.
*   **Meninggalkan Lapangan Tanpa Cleanup**: Setelah simulasi selesai (komponen ditutup/pindah halaman), Anda langsung pulang begitu saja meninggalkan matras dan bola berserakan di lapangan futsal. Penyewa berikutnya akan marah karena lapangan penuh sampah, dan pengelola futsal akan kehabisan ruang lapangan (Kebocoran memori / *Memory Leak*).
*   **Fungsi Pembersih (Cleanup)**: Sebelum melangkah keluar dari pintu pagar lapangan, Anda wajib melipat kembali seluruh tandu medis dan memasukkan bola ke dalam keranjang gudang agar lapangan bersih kembali seperti semula.

---

## 2. Bagaimana Cara Menulis Fungsi Pembersih?

Fungsi pembersih ditulis berupa fungsi callback anonim yang dikembalikan di akhir baris `useEffect` menggunakan kata kunci **`return`**.

```javascript
useEffect(() => {
  // 1. KODE UTAMA EFEK (Dijalankan saat komponen muncul di layar)
  console.log("Efek Dijalankan: Tandu Medis Dibentangkan.");

  return () => {
    // 2. KODE PEMBERSIH (Dijalankan saat komponen dihancurkan/ditutup)
    console.log("Cleanup Dijalankan: Tandu Medis Dilipat Kembali.");
  };
}, []); // Array dependensi kosong artinya hanya berjalan saat mount dan unmount
```

---

## 3. Studi Kasus PMI: Menghentikan Timer Stok Darah Darurat

Jika kita menyalakan interval pengecekan database stok darah berkala tanpa mematikannya saat admin pindah ke halaman lain, browser akan terus menembak API tersebut di latar belakang secara sia-sia.

### Kode Contoh Implementasi Pembersihan yang Benar:

```jsx
// src/components/MonitorDetikStok.jsx
import React, { useState, useEffect } from 'react';

export default function MonitorDetikStok() {
  const [stokA, setStokA] = useState(50);

  useEffect(() => {
    // 1. Jalankan interval timer pengecekan database setiap 5 detik sekali
    const idInterval = setInterval(() => {
      console.log("Tembak API: Memeriksa data stok golongan darah A ke database...");
      // Simulasi pengurangan stok dinamis
      setStokA(prev => (prev > 0 ? prev - 1 : 50));
    }, 5000);

    // 2. KEMBALIKAN FUNGSI PEMBERSIH
    return () => {
      // Mematikan alarm interval agar tidak berjalan abadi di latar belakang RAM browser
      clearInterval(idInterval);
      console.log("✓ Sukses membersihkan interval timer dari RAM browser.");
    };
  }, []); // Hanya berjalan saat komponen dipasang pertama kali (mount)

  return (
    <div className="p-6 bg-slate-900 text-white rounded-2xl">
      <h4 className="text-xs text-red-500 font-bold uppercase">Live Monitor Gol A</h4>
      <p className="text-xl font-bold mt-2">{stokA} Kantong Tersedia</p>
    </div>
  );
}
```

---

## 4. Kapan Saja Fungsi Pembersih Dijalankan oleh React?

React menjalankan fungsi pembersih Anda pada dua kondisi spesifik:
1.  **Saat Komponen Ditutup (Unmount)**: Ketika pengguna berpindah halaman (misal dari halaman stok ke halaman login), komponen dihapus dari layar dan dibersihkan dari memori.
2.  **Sebelum Menjalankan Ulang Efek Berikutnya**: Jika Anda menyertakan variabel di dalam array dependensi (contoh: `[idRelawan]`), React akan menjalankan fungsi pembersih efek lama terlebih dahulu sebelum memicu efek baru dengan ID relawan yang baru.

---

## 5. Latihan Soal Mandiri
1. Amati kode komponen `MonitorDetikStok` di atas.
2. Jika petugas admin membuka halaman monitor tersebut selama 10 menit (sehingga interval berjalan), lalu mengklik tombol keluar (logout) untuk kembali ke halaman login (komponen `MonitorDetikStok` ditutup/unmount).
3. Jelaskan apa yang akan terjadi pada terminal console log browser jika kita menghapus baris `clearInterval(idInterval);` dari kode tersebut.

---

## 6. Kunci Jawaban Soal & Penjelasan

### Analisis Dampak Tanpa Cleanup:
1.  **Interval Tetap Berjalan Abadi**: Jika baris `clearInterval(idInterval)` dihapus, browser tidak pernah menerima perintah untuk mematikan timer interval tersebut.
2.  **Pesan Log Hantu**: Meskipun halaman monitor stok sudah ditutup dan layar menampilkan halaman login, di tab Console log F12 browser akan tetap muncul tulisan secara berkala setiap 5 detik sekali: *"Tembak API: Memeriksa data stok golongan darah A..."*.
3.  **Kebocoran Memori (Memory Leak)**: Karena fungsi state `setStokA` di dalam interval masih terus dipanggil pada komponen yang sudah tidak ada di layar (sudah unmount), browser React akan mengeluarkan peringatan merah besar di console: *"Warning: Can't perform a React state update on an unmounted component. This is a no-op, but it indicates a memory leak in your application."*
4.  **Bencana Akhir**: Jika admin berulang kali membuka dan menutup halaman monitor tersebut, akan tercipta puluhan interval hantu baru yang berjalan bersamaan di latar belakang, membuat RAM browser komputer admin lambat dan macet total.
