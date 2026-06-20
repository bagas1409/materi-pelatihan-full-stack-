# Hari 21.1: Reaktivitas React - State vs Variabel Biasa
## Mengapa Mengubah Variabel Biasa Tidak Membuat Layar Berubah, dan Bagaimana State Memicu Render Ulang

Selamat datang di Hari 21.1! Ini adalah materi tambahan penting untuk memperkuat pemahaman reaktivitas Anda di React.

Bagi pemula yang baru berpindah dari JavaScript biasa ke React, salah satu kesalahan paling umum adalah mencoba mendeklarasikan variabel let biasa (seperti `let counter = 0`) di dalam komponen, lalu heran mengapa saat nilai variabel tersebut berubah, angka di layar monitor tetap tidak bergerak. Mari kita pelajari alasannya secara mendalam.

---

## 1. Siklus Hidup Eksekusi Fungsi Komponen React

### 💡 Analogi Dunia Nyata: "Mesin Proyektor Bioskop & Lembaran Film"
Setiap kali React menggambar ulang layar Anda:
*   **Fungsi Komponen (Proyektor Bioskop)**: Adalah mesin yang memutar film. Komponen React sebenarnya hanyalah fungsi JavaScript biasa yang dipanggil berulang kali dari atas ke bawah.
*   **Variabel Let Biasa (Coretan Spidol di Lensa Proyektor)**: Anda mencoret angka `"1"` di lensa proyektor. Saat proyektor dinyalakan ulang untuk memuat frame film berikutnya (proses re-render), lensa dibersihkan total dan coretan Anda hilang kembali menjadi nilai default awal. Komponen membuang memori let lama Anda.
*   **State `useState` (Slide Film Fisik Terpasang)**: Adalah slide rol film yang terpasang kokoh di dalam slot memori proyektor. Berapa kalipun proyektor dimatikan dan dinyalakan ulang, rol film tersebut tetap menetap dan mempertahankan gambar adegan terakhir Anda.

---

## 2. Mengapa Variabel Biasa Gagal Memperbarui Layar?

Mari kita bandingkan dua kode berikut untuk melihat perbedaannya.

### Kasus Gagal: Menggunakan Variabel Let Biasa

```jsx
export default function MonitorGagal() {
  let jumlahStok = 10; // Dideklarasikan ulang menjadi 10 di setiap siklus render!

  const handleTambah = () => {
    jumlahStok = jumlahStok + 1;
    console.log("Jumlah Stok di Console:", jumlahStok); 
    // Console akan mencetak angka 11, 12, dst. Tapi layar tetap menampilkan angka 10!
  };

  return (
    <div>
      <p>Stok Darah: {jumlahStok}</p>
      <button onClick={handleTambah}>Tambah Stok</button>
    </div>
  );
}
```
*Mengapa Layar Tidak Berubah?:* 
1.  Mengubah nilai `jumlahStok` tidak memberi tahu React untuk menjalankan ulang fungsi `MonitorGagal()`. Browser tidak tahu ada perubahan data.
2.  Kalaupun ada pemicu eksternal yang memaksa komponen me-render ulang, baris `let jumlahStok = 10` akan dibaca ulang dari baris paling atas, memaksa variabel tersebut kembali ke nilai aslinya `10`.

---

### Kasus Sukses: Menggunakan State React (`useState`)

```jsx
import React, { useState } from 'react';

export default function MonitorSukses() {
  // useState menyisihkan ruang memori khusus di luar siklus fungsi biasa
  const [jumlahStok, setJumlahStok] = useState(10);

  const handleTambah = () => {
    // Fungsi setJumlahStok melakukan dua hal ajaib:
    // 1. Memperbarui memori state di dalam React
    // 2. Memicu React untuk memanggil ulang fungsi MonitorSukses() (Re-render)
    setJumlahStok(jumlahStok + 1);
  };

  return (
    <div>
      <p>Stok Darah: {jumlahStok}</p>
      <button onClick={handleTambah}>Tambah Stok</button>
    </div>
  );
}
```

---

## 3. Latihan Soal Mandiri
1. Analisis alur jalannya fungsi komponen React saat tombol pada kode `MonitorSukses` diklik untuk pertama kalinya. Tuliskan urutan kejadiannya secara berurutan.
2. Jika Anda membutuhkan variabel untuk menyimpan data sementara yang **tidak perlu memicu render visual di layar** saat nilainya berubah (misal: ID timer interval), apakah disarankan menggunakan `useState`? Sebutkan hook bawaan React alternatif apa yang paling tepat untuk kasus ini.

---

## 4. Kunci Jawaban Soal & Penjelasan

### Jawaban 1: Urutan Kejadian Render Ulang
1.  Pengguna mengklik tombol *"Tambah Stok"*.
2.  Event click memicu fungsi `handleTambah()` berjalan.
3.  Fungsi `setJumlahStok(jumlahStok + 1)` dipanggil.
4.  React menangkap instruksi tersebut, menghentikan eksekusi sementara, lalu memperbarui nilai state di dalam memori internalnya dari `10` menjadi `11`.
5.  React memicu proses **Render Ulang (Re-render)** pada komponen `MonitorSukses()`.
6.  Fungsi `MonitorSukses()` dipanggil ulang dari baris paling atas.
7.  Saat mencapai baris `const [jumlahStok, setJumlahStok] = useState(10)`, React mengabaikan angka default `10` dan mengembalikan nilai ter-update dari memori yaitu `11`.
8.  React menggambar ulang HTML (Real DOM) di bagian teks `{jumlahStok}` sehingga layar HP/PC menampilkan angka `11`.

### Jawaban 2: Alternatif Penyimpanan Tanpa Render Ulang
*   **Tidak disarankan** menggunakan `useState` karena setiap perubahan nilai state akan memaksa komponen menggambar ulang seluruh layarnya (membuang resource CPU sia-sia untuk data yang tidak terlihat di layar).
*   **Alternatif Terbaik**: Gunakan hook bawaan React bernama **`useRef`** (contoh: `const timerRef = useRef(null)`). Nilai di dalam `useRef` disimpan di memori awet seperti state, dapat diubah-ubah kapan saja tanpa memicu siklus gambar ulang (re-render) pada komponen.
