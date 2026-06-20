# Hari 17: Integrasi Tailwind CSS - Utilitas Kelas & Desain Sistem
## Studi Kasus: Mendesain Card Monitoring Suhu Kulkas Cold-Chain PMI

Selamat datang di Hari 17! Hari ini kita belajar **Tailwind CSS** — cara mendesain tampilan web yang sangat cepat tanpa perlu membuat file CSS terpisah.

---

## 1. Apa itu Tailwind CSS?

Biasanya saat belajar CSS biasa, Anda menulis seperti ini:

**File `style.css` (CSS Biasa):**
```css
.card-stok {
    background-color: white;
    padding: 16px;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
```

**File `App.jsx`:**
```jsx
<div className="card-stok">...</div>
```

Dengan **Tailwind CSS**, Anda tidak perlu file CSS terpisah sama sekali. Desain langsung ditulis di elemen HTML/JSX menggunakan **kelas utilitas (utility classes)**:

```jsx
<div className="bg-white p-4 rounded-xl shadow-sm">...</div>
```

Hasilnya **sama persis**! Tapi lebih cepat karena tidak perlu bolak-balik antara dua file.

---

## 2. Instalasi Tailwind CSS di Proyek Vite

Jalankan perintah ini di terminal proyek Anda:

```bash
npm install -D tailwindcss @tailwindcss/vite
```

Lalu buka file `vite.config.js` dan tambahkan plugin Tailwind:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(), // Tambahkan baris ini
    ],
})
```

Terakhir, buka (atau buat) file `src/index.css` dan pastikan berisi hanya satu baris ini:

```css
@import "tailwindcss";
```

Pastikan file `index.css` diimport di `main.jsx`:
```jsx
import './index.css' // Harus ada baris ini!
```

---

## 3. Cara Kerja Kelas Utilitas Tailwind

Setiap kelas Tailwind memiliki arti yang sangat deskriptif. Berikut "kamus" kelas yang paling sering digunakan:

### Warna & Latar Belakang
| Kelas Tailwind | Artinya |
|---|---|
| `bg-white` | Latar belakang putih |
| `bg-red-50` | Latar belakang merah sangat muda |
| `bg-red-600` | Latar belakang merah pekat |
| `text-gray-700` | Warna teks abu-abu tua |
| `text-white` | Warna teks putih |

### Jarak (Spasi)
| Kelas Tailwind | Artinya |
|---|---|
| `p-4` | Padding (jarak dalam) semua sisi sebesar 16px |
| `px-6` | Padding horizontal (kiri & kanan) 24px |
| `py-3` | Padding vertical (atas & bawah) 12px |
| `m-4` | Margin (jarak luar) semua sisi 16px |
| `mb-2` | Margin bawah (margin-bottom) 8px |

### Ukuran & Bentuk
| Kelas Tailwind | Artinya |
|---|---|
| `w-full` | Lebar 100% dari induknya |
| `w-12` | Lebar tetap 48px |
| `h-8` | Tinggi tetap 32px |
| `rounded-xl` | Sudut membulat besar |
| `rounded-full` | Bentuk lingkaran sempurna |

### Bayangan & Border
| Kelas Tailwind | Artinya |
|---|---|
| `shadow-sm` | Bayangan tipis |
| `shadow-md` | Bayangan sedang |
| `border` | Garis border tipis default |
| `border-red-200` | Garis border merah muda |

---

## 4. Studi Kasus PMI: Card Monitoring Suhu Kulkas

Di Admin Panel PMI, terdapat kartu yang menampilkan suhu kulkas cold-chain penyimpanan darah secara real-time. Mari kita bangun tampilan kartu tersebut menggunakan Tailwind:

```jsx
// src/components/ColdChainCard.jsx

function ColdChainCard() {
    const suhu = 4.2;
    const isAman = suhu >= 2 && suhu <= 6;

    return (
        // Kartu utama - latar putih, sudut bulat, bayangan
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

            {/* Judul kartu */}
            <div className="flex items-center gap-3 mb-6">
                {/* Ikon bulat biru */}
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                    <span className="text-blue-600 text-sm">❄</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800">Cold Chain Storage</h3>
            </div>

            {/* Angka suhu besar */}
            <div className="flex items-end gap-2 mb-4">
                <span className="text-5xl font-black text-gray-900">{suhu}</span>
                <span className="text-xl font-bold text-emerald-500 mb-1">°C</span>
            </div>

            {/* Lencana status */}
            <span className={`
                px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                ${isAman
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-red-100 text-red-700'
                }
            `}>
                {isAman ? 'Suhu Optimal' : 'BAHAYA - Suhu Kritis!'}
            </span>

        </div>
    )
}

export default ColdChainCard
```

**Cara membaca kode di atas:**
- `flex items-center gap-3`: Susun elemen bersebelahan secara horizontal dengan jarak 12px
- `rounded-2xl`: Sudut sangat bulat
- `font-black`: Teks tebal maksimal
- `text-5xl`: Ukuran font sangat besar (untuk angka suhu)
- `tracking-wider`: Jarak antar huruf lebih lebar (untuk lencana)

---

## 5. Konsep Responsif di Tailwind

Tailwind mendukung desain responsif menggunakan **prefix** sebelum kelas:

| Prefix | Artinya | Lebar Layar |
|---|---|---|
| (tanpa prefix) | Semua ukuran layar | Default |
| `md:` | Tablet ke atas | ≥ 768px |
| `lg:` | Laptop ke atas | ≥ 1024px |

```jsx
{/* 1 kolom di HP, 3 kolom di Laptop */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    ...
</div>
```

Di Admin Panel PMI, grid metrik dashboard menggunakan `grid-cols-2 lg:grid-cols-4` — artinya di HP tampil 2 kolom, di laptop tampil 4 kolom sekaligus.

---

## 6. Latihan Soal

1. Pasang Tailwind CSS ke proyek Vite Anda mengikuti langkah instalasi di atas.
2. Buat file `src/components/StokCard.jsx`.
3. Di dalam komponen tersebut, buat kartu yang menampilkan:
   - Judul teks **"Stok Darah Golongan O"** berwarna merah gelap
   - Angka besar **"25"** sebagai nilai stok
   - Teks kecil **"Kantong"** di samping angka
   - Latar belakang kartu putih dengan sudut bulat dan bayangan tipis
4. Gunakan **minimal 5 kelas Tailwind berbeda** dalam membuat kartu tersebut.
5. Tampilkan komponen `StokCard` di dalam `App.jsx`.

---

## 7. Kunci Jawaban

```jsx
// src/components/StokCard.jsx
function StokCard() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 w-64">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Stok Darah Golongan O
            </p>
            <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-gray-900">25</span>
                <span className="text-sm font-semibold text-gray-500">Kantong</span>
            </div>
        </div>
    )
}

export default StokCard
```

```jsx
// src/App.jsx
import StokCard from './components/StokCard'

function App() {
    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <StokCard />
        </div>
    )
}

export default App
```
