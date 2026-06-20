# Hari 19: Bekerja dengan React Props
## Studi Kasus: Komponen `StatCard` Dinamis untuk Metrik Dashboard PMI

Selamat datang di Hari 19! Kemarin kita sudah mencicipi penggunaan props sekilas. Hari ini kita akan mempelajari **Props** secara mendalam — cara utama untuk mengirimkan data dari satu komponen ke komponen lain di React.

---

## 1. Apa itu Props?

**Props** adalah singkatan dari *Properties* (Properti). Analogi terbaiknya adalah **formulir pesanan di restoran**.

Bayangkan:
- Komponen adalah **tukang masak** di dapur
- Props adalah **kertas formulir pesanan** yang dikirim dari pelanggan ke dapur
- Pelanggan (komponen induk/parent) mengisi formulir: "Masak Nasi Goreng, level pedas 2, tanpa bawang"
- Tukang masak (komponen anak/child) menerima formulir dan memasak sesuai pesanan

Dalam konteks React, setiap kali kita menulis:
```jsx
<BloodBadge golongan="A" />
```

Kita sedang mengirimkan "formulir pesanan" ke komponen `BloodBadge` dengan satu isian: `golongan` berisi nilai `"A"`.

---

## 2. Cara Menerima Props di Komponen

```jsx
// Cara 1: Menerima seluruh objek props
function Komponen(props) {
    return <p>{props.nama}</p>
}

// Cara 2 (Lebih Populer): Destructuring langsung di parameter
function Komponen({ nama, usia }) {
    return <p>{nama} - {usia} tahun</p>
}
```

**Cara 2 (destructuring)** lebih disukai karena kode menjadi lebih bersih dan mudah dibaca — kita langsung tahu variabel apa saja yang dipakai.

---

## 3. Macam-Macam Tipe Data Props

Props bisa menampung berbagai tipe data JavaScript:

```jsx
<Komponen
    teks="PMI Pringsewu"         {/* String */}
    jumlah={150}                  {/* Number - pakai kurung kurawal! */}
    isAktif={true}               {/* Boolean */}
    warna="red"                  {/* String */}
    daftarGolongan={["A","B"]}   {/* Array */}
    dataUDD={{ nama: "PMI" }}    {/* Object */}
    handleKlik={() => alert("Klik!")} {/* Fungsi */}
/>
```

**Aturan Penting**: Untuk nilai selain String, selalu gunakan kurung kurawal `{}` saat memberikan nilai props.

---

## 4. Props Bersifat "Read-Only"

Props **tidak boleh diubah** di dalam komponen anak. Komponen anak hanya boleh **membaca** apa yang dikirimkan dari induk. Ini seperti tukang masak tidak boleh mengubah isi formulir pesanan pelanggan.

```jsx
// ❌ DILARANG - Mengubah nilai props di dalam komponen
function Kartu({ jumlah }) {
    jumlah = jumlah * 2  // ERROR! Jangan dilakukan!
    return <p>{jumlah}</p>
}

// ✅ BENAR - Buat variabel baru berdasarkan props
function Kartu({ jumlah }) {
    const jumlahDiperbarui = jumlah * 2  // Buat variabel baru yang berbeda
    return <p>{jumlahDiperbarui}</p>
}
```

---

## 5. Props Default Value

Anda bisa menentukan nilai cadangan yang otomatis terpakai jika props tidak dikirimkan:

```jsx
function StatusLabel({ status = "TIDAK DIKETAHUI", warna = "gray" }) {
    return (
        <span className={`text-${warna}-600`}>{status}</span>
    )
}

// Jika dipanggil tanpa props, otomatis pakai nilai default
<StatusLabel />  {/* Menampilkan: "TIDAK DIKETAHUI" */}
```

---

## 6. Studi Kasus PMI: Komponen `StatCard` Untuk Metrik Dashboard

Di dashboard Admin Panel PMI, ada 4 kartu metrik di bagian atas:
- Total Stok Darah
- Stok Kritis (< 5 kantong)
- Sedang Diproses PMI
- Transfusi Hari Ini

Keempat kartu ini tampak **serupa strukturnya** tetapi berbeda **ikon, judul, nilai, dan warnanya**. Ini kasus sempurna untuk menggunakan Props!

```jsx
// src/components/StatCard.jsx

function StatCard({ judul, nilai, satuan, ikon, warnaIkon, warnaLatar }) {
    return (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100
                        flex items-center gap-4 hover:shadow-md transition-shadow">

            {/* Ikon di sebelah kiri */}
            <div className={`
                w-12 h-12 rounded-xl flex items-center justify-center
                shrink-0 border
                ${warnaLatar} ${warnaIkon}
            `}>
                {/* Ikon dikirim dari luar sebagai props */}
                {ikon}
            </div>

            {/* Teks di sebelah kanan */}
            <div>
                <div className="text-2xl font-black text-gray-900">
                    {nilai}
                    <span className="text-xs font-semibold text-gray-400 ml-1">{satuan}</span>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mt-0.5">
                    {judul}
                </div>
            </div>

        </div>
    )
}

export default StatCard
```

### Cara Menggunakan `StatCard` di Dashboard

```jsx
// src/App.jsx
import StatCard from './components/StatCard'

function App() {
    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                Dashboard Admin PMI
            </h1>

            {/* Grid 4 kolom untuk metrik */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                <StatCard
                    judul="Stok Tersedia"
                    nilai={150}
                    satuan="Unit"
                    ikon="📦"
                    warnaIkon="text-purple-600"
                    warnaLatar="bg-purple-50 border-purple-100"
                />

                <StatCard
                    judul="Stok Kritis"
                    nilai={3}
                    satuan="Item"
                    ikon="⚠️"
                    warnaIkon="text-red-600"
                    warnaLatar="bg-red-50 border-red-100"
                />

                <StatCard
                    judul="Diproses PMI"
                    nilai={7}
                    satuan="Permintaan"
                    ikon="⏳"
                    warnaIkon="text-amber-600"
                    warnaLatar="bg-amber-50 border-amber-100"
                />

                <StatCard
                    judul="Transfusi Hari Ini"
                    nilai={12}
                    satuan="Unit"
                    ikon="✅"
                    warnaIkon="text-emerald-600"
                    warnaLatar="bg-emerald-50 border-emerald-100"
                />

            </div>
        </div>
    )
}

export default App
```

Dengan satu komponen `StatCard`, kita bisa membuat 4 kartu berbeda hanya dengan mengubah nilai props-nya. **Sangat efisien!**

---

## 7. Latihan Soal

Buat komponen `InfoRow` yang digunakan untuk menampilkan baris informasi di halaman profil pendonor.

Komponen menerima props:
- `label` (String) - nama fieldnya, contoh: `"Golongan Darah"`
- `nilai` (String) - isinya, contoh: `"O"`
- `penting` (Boolean, default = `false`) - jika `true`, tampilkan nilai dengan warna merah pekat; jika `false`, tampilkan dengan warna abu-abu biasa.

Tampilkan komponen tersebut 3 kali di `App.jsx` dengan data berikut:
- Label: "Nama Lengkap" | Nilai: "Budi Santoso" | Penting: false
- Label: "Golongan Darah" | Nilai: "O" | Penting: true
- Label: "Total Donor" | Nilai: "12 Kali" | Penting: false

---

## 8. Kunci Jawaban

```jsx
// src/components/InfoRow.jsx
function InfoRow({ label, nilai, penting = false }) {
    return (
        <div className="flex justify-between items-center py-3 border-b border-slate-100">
            <span className="text-sm text-gray-500">{label}</span>
            <span className={`text-sm font-bold ${penting ? 'text-red-600' : 'text-gray-800'}`}>
                {nilai}
            </span>
        </div>
    )
}

export default InfoRow
```

```jsx
// src/App.jsx
import InfoRow from './components/InfoRow'

function App() {
    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <div className="bg-white rounded-2xl shadow-sm p-6 max-w-md">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Profil Pendonor</h2>
                <InfoRow label="Nama Lengkap" nilai="Budi Santoso" />
                <InfoRow label="Golongan Darah" nilai="O" penting={true} />
                <InfoRow label="Total Donor" nilai="12 Kali" />
            </div>
        </div>
    )
}

export default App
```
