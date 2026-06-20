# Hari 18: Pengenalan JSX & Pembuatan Komponen Pertama
## Studi Kasus: Membuat Komponen Lencana Status `BloodBadge`

Selamat datang di Hari 18! Hari ini kita akan memahami **JSX** — cara penulisan khusus React yang terlihat seperti campuran HTML dan JavaScript. Kita juga akan membuat komponen pertama yang sebenarnya.

---

## 1. Apa itu JSX?

JSX adalah singkatan dari **JavaScript XML**. Ini adalah sintaks khusus yang memungkinkan kita menulis tampilan (UI) langsung di dalam file JavaScript — tanpa perlu membuat file HTML terpisah.

Perhatikan perbedaan ini:

**HTML biasa (bukan React):**
```html
<div class="kartu">
    <h1>Halo PMI</h1>
</div>
```

**JSX di dalam React:**
```jsx
function Kartu() {
    return (
        <div className="kartu">
            <h1>Halo PMI</h1>
        </div>
    )
}
```

**Perbedaan yang perlu diingat:**
| HTML Biasa | JSX (React) |
|---|---|
| `class="..."` | `className="..."` |
| `for="..."` | `htmlFor="..."` |
| `<!-- komentar -->` | `{/* komentar */}` |
| Atribut memakai kebab-case: `background-color` | Atribut memakai camelCase: `backgroundColor` |

---

## 2. Aturan Penulisan JSX

Ada **3 aturan wajib** yang harus selalu Anda ingat:

### Aturan 1: Harus Ada Satu Elemen Pembungkus
JSX hanya boleh mengembalikan **satu elemen induk**. Jika ada lebih dari satu elemen, bungkus semua dengan `<div>` atau tag kosong `<>`:

```jsx
// ❌ SALAH - dua elemen sejajar tanpa pembungkus
return (
    <h1>Judul</h1>
    <p>Deskripsi</p>
)

// ✅ BENAR - dibungkus satu elemen
return (
    <>
        <h1>Judul</h1>
        <p>Deskripsi</p>
    </>
)
```

### Aturan 2: Tag Harus Selalu Ditutup
Di HTML biasa, `<br>` dan `<img>` tidak perlu penutup. Di JSX, semua tag WAJIB ditutup:

```jsx
// ❌ SALAH
<input type="text">
<img src="logo.png">

// ✅ BENAR
<input type="text" />
<img src="logo.png" />
```

### Aturan 3: JavaScript di Dalam JSX Pakai Kurung Kurawal `{}`
Untuk menyisipkan nilai variabel, ekspresi matematika, atau logika JavaScript ke dalam tampilan JSX, gunakan `{ }`:

```jsx
const namaUDD = "PMI Pringsewu";
const totalStok = 150;

return (
    <div>
        <h1>{namaUDD}</h1>
        <p>Total stok: {totalStok} Kantong</p>
        <p>Kapasitas sisa: {300 - totalStok} Kantong</p>
    </div>
)
```

---

## 3. Cara Membuat Komponen React

Komponen React adalah **fungsi JavaScript biasa** yang:
1. Namanya **selalu dimulai dengan huruf kapital** (contoh: `BloodBadge`, bukan `bloodBadge`)
2. Mengembalikan (**return**) elemen JSX

```jsx
// Struktur dasar komponen React
function NamaKomponen() {
    return (
        <div>
            {/* Isi tampilan di sini */}
        </div>
    )
}

export default NamaKomponen
```

---

## 4. Studi Kasus PMI: Komponen `BloodBadge`

Di Admin Panel PMI, ada lencana kecil berwarna yang menunjukkan golongan darah (A, B, AB, O) di mana-mana — di tabel relawan, di kartu stok, di profil pasien. Daripada menulis kode warna yang sama berulang-ulang, kita buat satu komponen khusus.

```jsx
// src/components/BloodBadge.jsx

function BloodBadge({ golongan }) {

    // Tentukan warna berdasarkan golongan darah
    let warna = ""
    let warnaLatar = ""

    if (golongan === "A") {
        warna = "text-red-700"
        warnaLatar = "bg-red-50 border-red-200"
    } else if (golongan === "B") {
        warna = "text-blue-700"
        warnaLatar = "bg-blue-50 border-blue-200"
    } else if (golongan === "AB") {
        warna = "text-purple-700"
        warnaLatar = "bg-purple-50 border-purple-200"
    } else if (golongan === "O") {
        warna = "text-emerald-700"
        warnaLatar = "bg-emerald-50 border-emerald-200"
    } else {
        warna = "text-gray-700"
        warnaLatar = "bg-gray-50 border-gray-200"
    }

    return (
        <span className={`
            inline-block px-2.5 py-0.5 rounded-full text-xs font-black
            border ${warnaLatar} ${warna}
        `}>
            {golongan}
        </span>
    )
}

export default BloodBadge
```

Perhatikan `{ golongan }` di dalam parameter fungsi — itu namanya **Props**. Kita akan mempelajarinya secara mendalam di Hari 19. Untuk sekarang, anggap saja itu adalah "informasi yang dikirimkan ke komponen dari luar".

### Cara Menggunakan Komponen

```jsx
// src/App.jsx
import BloodBadge from './components/BloodBadge'

function App() {
    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
                Komponen BloodBadge:
            </h2>

            {/* Menggunakan komponen BloodBadge berkali-kali
                dengan golongan yang berbeda */}
            <div className="flex gap-3">
                <BloodBadge golongan="A" />
                <BloodBadge golongan="B" />
                <BloodBadge golongan="AB" />
                <BloodBadge golongan="O" />
            </div>
        </div>
    )
}

export default App
```

Komponen satu kali ditulis, bisa dipakai berkali-kali! Inilah kekuatan React.

---

## 5. Latihan Soal

1. Buat file `src/components/StatusBadge.jsx`.
2. Di dalam komponen tersebut, buat lencana status permintaan darah. Komponen menerima input `status` yang bisa berisi: `"PENDING"`, `"DIPROSES"`, atau `"SELESAI"`.
3. Berikan warna berbeda untuk masing-masing status:
   - `"PENDING"` → teks kuning, latar kuning muda
   - `"DIPROSES"` → teks biru, latar biru muda
   - `"SELESAI"` → teks hijau, latar hijau muda
4. Tampilkan tiga komponen `StatusBadge` di `App.jsx` dengan ketiga nilai status tersebut.

---

## 6. Kunci Jawaban

```jsx
// src/components/StatusBadge.jsx
function StatusBadge({ status }) {

    let gaya = ""

    if (status === "PENDING") {
        gaya = "bg-yellow-50 text-yellow-700 border-yellow-200"
    } else if (status === "DIPROSES") {
        gaya = "bg-blue-50 text-blue-700 border-blue-200"
    } else if (status === "SELESAI") {
        gaya = "bg-emerald-50 text-emerald-700 border-emerald-200"
    }

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${gaya}`}>
            {status}
        </span>
    )
}

export default StatusBadge
```

```jsx
// src/App.jsx
import StatusBadge from './components/StatusBadge'

function App() {
    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <div className="flex gap-3">
                <StatusBadge status="PENDING" />
                <StatusBadge status="DIPROSES" />
                <StatusBadge status="SELESAI" />
            </div>
        </div>
    )
}

export default App
```
