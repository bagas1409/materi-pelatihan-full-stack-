# Hari 16: Setup React dengan Vite & Struktur Proyek
## Studi Kasus: Inisialisasi Proyek Admin Panel PMI

Selamat datang di Fase 2! Mulai hari ini kita memasuki dunia **React** — teknologi yang digunakan untuk membangun Admin Panel PMI. Hari ini kita setup proyeknya dari nol.

---

## 1. Apa itu React?

Bayangkan Anda membangun dashboard Admin PMI. Di dalamnya ada:
- Kartu metrik stok darah (di kiri)
- Tabel riwayat donor (di tengah)
- Sidebar navigasi (di kiri)

Tanpa React, jika stok darah berubah, Anda harus **mengupdate seluruh halaman HTML secara manual**. Ini lambat dan membingungkan.

Dengan React, Anda cukup bilang: *"Hei, data stok berubah!"* dan React akan **secara otomatis menperbarui hanya bagian yang perlu diperbarui** tanpa me-reload halaman.

**React menggunakan konsep Komponen** — seperti blok LEGO. Setiap bagian UI (kartu, tabel, sidebar) adalah komponen tersendiri yang bisa disusun dan dipakai ulang.

---

## 2. Apa itu Vite?

Vite adalah **alat bantu pembangunan proyek** yang sangat cepat. Analoginya seperti scaffolding (kerangka baja) saat membangun gedung — Vite menyiapkan semua fondasi, konfigurasi, dan alat yang Anda butuhkan agar bisa langsung coding.

Dulu orang memakai `Create React App` (CRA), tapi sekarang **Vite jauh lebih cepat dan ringan** sehingga menjadi standar industri.

---

## 3. Cara Membuat Proyek React + Vite

Buka Terminal (Command Prompt/PowerShell), lalu ketik perintah berikut:

```bash
# Buat proyek baru. "admin-pmi" adalah nama folder proyeknya.
npm create vite@latest admin-pmi

# Pilih menu berikut saat muncul pertanyaan:
# ? Select a framework › React
# ? Select a variant  › JavaScript
```

Setelah selesai, jalankan perintah lanjutan:

```bash
# 1. Masuk ke folder proyek
cd admin-pmi

# 2. Install semua library yang dibutuhkan
npm install

# 3. Jalankan server lokal (live preview di browser)
npm run dev
```

Buka browser, ketik `http://localhost:5173` — proyek React Anda sudah jalan! 🎉

---

## 4. Memahami Struktur Folder Proyek

Setelah Vite selesai setup, inilah struktur folder yang muncul:

```
admin-pmi/
│
├── node_modules/     ← Library pihak ketiga (JANGAN DISENTUH)
│
├── public/           ← File statis seperti gambar/favicon
│
├── src/              ← INI TEMPAT KITA BEKERJA SETIAP HARI
│   ├── App.jsx       ← Komponen induk utama (pusat koordinasi)
│   └── main.jsx      ← Titik entry, menyambung React ke HTML
│
├── index.html        ← Template HTML dasar
└── package.json      ← Daftar library & konfigurasi proyek
```

**Aturan Penting**: Hampir seluruh waktu Anda sebagai developer akan dihabiskan di dalam folder `src/`. File di luar `src/` jarang perlu diubah.

---

## 5. Studi Kasus PMI: Merapikan Struktur Folder Proyek

Di proyek Admin Panel PMI yang asli, struktur `src/` dirapikan seperti ini:

```
src/
├── api/              ← Semua fungsi untuk bicara ke server backend
│   ├── axios.ts      ← Konfigurasi Axios (alat komunikasi HTTP)
│   └── hospital.ts   ← Fungsi khusus data rumah sakit
│
├── components/       ← Komponen kecil yang bisa dipakai berulang
│   ├── ui/           ← Komponen UI dasar (Button, Badge, dll)
│   └── layout/       ← Sidebar, Header
│
├── pages/            ← Halaman-halaman utama aplikasi
│   ├── admin/        ← Halaman khusus Admin PMI
│   └── rs_swasta/    ← Halaman khusus RS Swasta
│
└── App.tsx           ← Komponen induk & pengatur rute
```

Tujuannya adalah agar saat proyek besar, kita tidak perlu pusing mencari file. Seperti lemari baju yang rapi — baju kerja di laci kanan, baju santai di laci kiri.

---

## 6. Isi File `main.jsx` (Jangan Ubah Dulu)

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Baris ini memerintahkan React untuk "menyambungkan" komponen App
// ke dalam elemen <div id="root"> yang ada di index.html
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
```

**Cara Membacanya**: Cari elemen HTML dengan id `root` di file `index.html`, lalu letakkan seluruh aplikasi React kita (yang dimulai dari komponen `<App />`) di dalam sana.

---

## 7. Isi File `App.jsx` (Kode Pertama Anda)

Hapus isi bawaan `App.jsx` dari Vite, lalu ganti dengan ini:

```jsx
function App() {
    return (
        <div>
            <h1>Admin Panel PMI Pringsewu</h1>
            <p>Sistem Manajemen Donor Darah</p>
        </div>
    )
}

export default App
```

Simpan file. Browser akan **otomatis refresh** menampilkan perubahan. Ini disebut **Hot Module Replacement (HMR)** — salah satu keunggulan Vite.

---

## 8. Latihan Soal

1. Buat proyek Vite + React baru dengan nama `belajar-pmi`.
2. Jalankan server lokal menggunakan `npm run dev`.
3. Buka `src/App.jsx`, ubah teksnya menjadi: `"Selamat Datang di Dashboard Donor Darah"`.
4. Buat struktur folder `src/pages/` dan `src/components/` secara manual.
5. Pastikan perubahan muncul otomatis di browser tanpa harus me-refresh manual.

---

## 9. Kunci Jawaban

Lihat bagian 7 di atas — itulah isi file `App.jsx` yang benar. Untuk membuat folder `pages` dan `components`, cukup klik kanan di VS Code pada folder `src`, lalu pilih "New Folder".
