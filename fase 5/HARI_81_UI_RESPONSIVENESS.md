# Hari 81: Uji Responsivitas UI di Berbagai Resolusi Layar
## Merapikan Grid Dashboard Admin Panel Agar Rapi di Tablet dan Layar Laptop Kecil

Selamat datang di Hari 81! Kita memulai **Fase 5: Fitur Advanced, Integrasi Akhir & Deployment (Hari 81 - 90)**.

Hari ini kita akan fokus pada **Responsivitas UI** di frontend web admin panel. Layar laptop dinas petugas PMI di lapangan seringkali memiliki resolusi kecil (1366x768), sedangkan monitor di kantor pusat UDD berukuran besar (Full HD 1920x1080) atau tablet Android portabel. Kita harus memastikan tampilan dashboard admin panel DonorKu tetap proporsional dan tidak bertabrakan di semua perangkat ini menggunakan Tailwind CSS breakpoint.

---

## 1. Konsep Breakpoint di Tailwind CSS

### 💡 Analogi Dunia Nyata: "Meja Lipat Serbaguna"
Bayangkan Anda memiliki meja belajar lipat di ruang administrasi PMI.
*   **Layar HP (Mobile)**: Meja dalam kondisi terlipat rapat karena ruangan sempit. Di atas meja hanya muat ditaruh satu cangkir kopi (Tampilan vertikal 1 kolom).
*   **Layar Tablet / Laptop Kecil (Medium - `md`)**: Meja dibuka setengah. Sekarang muat ditaruh cangkir kopi berdampingan dengan buku catatan (Tampilan 2 kolom berdampingan).
*   **Layar Monitor PC Kantor (Large - `lg`)**: Meja dibuka penuh. Muat ditaruh cangkir kopi, buku catatan, laptop besar, dan berkas map data sekaligus (Tampilan 3 kolom mendatar).

Tailwind menggunakan awalan nama media query (breakpoints) seperti `md:`, `lg:`, dan `xl:` untuk mengubah ukuran kolom secara otomatis saat resolusi layar melebar.

---

## 2. Tabel Standar Resolusi Tailwind CSS
*   **`tanpa prefix`** (Default): Untuk layar HP (lebar `< 640px`).
*   **`sm:`**: Untuk HP berlayar lebar (`>= 640px`).
*   **`md:`**: Untuk tablet (`>= 768px`).
*   **`lg:`**: Untuk layar laptop/komputer standar (`>= 1024px`).
*   **`xl:`**: Untuk monitor komputer besar (`>= 1280px`).

---

## 3. Studi Kasus PMI: Grid Dashboard Responsif

Kita akan merancang layout grid dashboard yang menampilkan ringkasan informasi PMI. Aturannya:
*   Di **HP**: 1 Kolom vertikal penuh.
*   Di **Tablet**: 2 Kolom berdampingan (`md:grid-cols-2`).
*   Di **Laptop/PC**: 3 Kolom mendatar (`lg:grid-cols-3`).

### Kode Contoh Lengkap:

```jsx
// src/components/DashboardGridResponsif.jsx
import React from 'react';
import { Droplet, AlertTriangle, Users } from 'lucide-react';

function DashboardGridResponsif() {
  return (
    <div className="p-6 bg-slate-50 min-h-screen space-y-6">
      
      {/* HEADER SECTION */}
      <div>
        <h2 className="text-xl font-black text-slate-800">Dashboard Utama UDD</h2>
        <p className="text-xs text-slate-400 mt-1">Pemantauan persediaan logistik dan relawan secara real-time.</p>
      </div>

      {/* GRID RESPONSIVE */}
      {/* 
        grid-cols-1: Default layar HP (1 kolom)
        md:grid-cols-2: Mulai ukuran tablet ke atas (2 kolom)
        lg:grid-cols-3: Mulai ukuran laptop ke atas (3 kolom)
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* KARTU 1: TOTAL STOK */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <Text className="text-[10px] font-bold text-slate-400 uppercase">Total Kantong Darah</Text>
            <p className="text-2xl font-black text-slate-800">1,240 <span className="text-xs font-normal text-slate-400">Pcs</span></p>
          </div>
          <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
            <Droplet className="w-6 h-6 fill-current" />
          </div>
        </div>

        {/* KARTU 2: CITO AKTIF */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <Text className="text-[10px] font-bold text-slate-400 uppercase">Permintaan CITO Darurat</Text>
            <p className="text-2xl font-black text-slate-800">3 <span className="text-xs font-normal text-slate-400">Kasus</span></p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* KARTU 3: RELAWAN REGISTER */}
        {/* 
          md:col-span-2 lg:col-span-1:
          Di tablet (md) kartu ke-3 ini akan melebar memakan 2 kolom penuh di baris baru 
          agar baris grid terlihat seimbang dan rapi tidak menyisakan ruang kosong.
        */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-between md:col-span-2 lg:col-span-1">
          <div className="space-y-1">
            <Text className="text-[10px] font-bold text-slate-400 uppercase">Relawan Siaga Aktif</Text>
            <p className="text-2xl font-black text-slate-800">845 <span className="text-xs font-normal text-slate-400">Jiwa</span></p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
            <Users className="w-6 h-6" />
          </div>
        </div>

      </div>
    </div>
  );
}

// Komponen teks helper agar tidak merusak React
const Text = ({ children, className }) => <span className={className}>{children}</span>;

export default DashboardGridResponsif;
```

---

## 4. Latihan Soal Mandiri
1. Analisis penggunaan tag kelas `md:col-span-2` di atas.
2. Buat skenario layout grid berisi **4 kartu**.
3. Atur agar susunan kartu di layar HP berupa 1 kolom, di layar tablet (md) berupa 2 kolom, dan di layar PC monitor (lg) berupa 4 kolom sejajar mendatar.
4. Tuliskan kode kelas Tailwind grid-nya secara singkat.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode konfigurasi kelas pembungkus grid yang benar:

```html
<!-- Solusi Susunan Grid 4 Kolom Responsif -->
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  <div>Kartu 1</div>
  <div>Kartu 2</div>
  <div>Kartu 3</div>
  <div>Kartu 4</div>
</div>
```
*Mengapa desain Mobile-First sangat direkomendasikan di Tailwind?:* Tailwind menggunakan prinsip **Mobile-First**. Artinya, kelas dasar yang Anda tulis tanpa awalan breakpoint (seperti `grid-cols-1`) akan diaplikasikan pertama kali untuk resolusi layar terkecil (HP). Breakpoint yang lebih tinggi (seperti `md:` dan `lg:`) bertindak sebagai aturan penimpa (override) yang hanya akan aktif saat lebar layar browser melampaui ambang batas piksel tersebut.
*Apa fungsi md:col-span-2?:* Berfungsi memaksa satu elemen kartu tertentu untuk melebar sejauh 2 kolom pada baris grid. Ini adalah teknik terbaik untuk merapikan kartu ganjil pada grid genap, mencegah adanya celah kosong bolong di sisi kanan layar tablet yang merusak estetika desain visual premium.
