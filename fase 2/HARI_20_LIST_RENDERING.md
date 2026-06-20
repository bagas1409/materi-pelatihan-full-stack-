# Hari 20: List & Key Rendering di React
## Studi Kasus: Merender Tabel Riwayat Donasi Relawan PMI

Selamat datang di Hari 20! Hari ini kita mempelajari cara menampilkan **daftar data (List)** di React — salah satu hal yang paling sering dilakukan dalam membangun aplikasi nyata seperti tabel riwayat donor, daftar RS rekanan, atau log distribusi darah.

---

## 1. Masalah Umum: Menampilkan Daftar Data

Di dunia nyata, data tidak pernah statis. Anda tidak bisa mengetik kartu relawan satu per satu secara manual di kode program:

```jsx
// ❌ CARA SALAH - Hardcoded, tidak scalable
function App() {
    return (
        <div>
            <p>Relawan: Budi - Golongan O</p>
            <p>Relawan: Siti - Golongan A</p>
            <p>Relawan: Ahmad - Golongan B</p>
            {/* Bagaimana jika ada 500 relawan?! */}
        </div>
    )
}
```

Solusinya: gunakan `.map()` yang sudah kita pelajari di Hari 13, tetapi kali ini di dalam JSX!

---

## 2. Cara Merender Daftar Dengan `.map()` di JSX

Karena `.map()` adalah ekspresi JavaScript, kita gunakan kurung kurawal `{}` untuk memasukkannya ke dalam JSX:

```jsx
const daftarNama = ["Budi", "Siti", "Ahmad"]

return (
    <ul>
        {daftarNama.map((nama) => (
            <li>{nama}</li>
        ))}
    </ul>
)
```

---

## 3. Mengapa Harus Ada `key`?

Jika Anda menjalankan kode di atas, React akan menampilkan **peringatan merah** di console:

```
Warning: Each child in a list should have a unique "key" prop.
```

**Mengapa?** Bayangkan ada 100 kartu relawan di layar. Tiba-tiba satu relawan baru ditambahkan. Tanpa `key`, React harus **menggambar ulang semua 100 kartu** dari nol untuk memastikan tidak ada yang berubah.

Dengan `key` yang unik pada setiap item, React cukup **menambahkan satu kartu baru saja** tanpa mengulang yang lain. Ini membuat aplikasi jauh lebih efisien.

```jsx
{daftarNama.map((nama, indeks) => (
    <li key={indeks}>{nama}</li>
))}
```

**Praktik Terbaik**: Gunakan **ID unik dari database** sebagai `key`, bukan indeks array (`0, 1, 2...`). Mengapa? Karena jika urutan data berubah (misal: setelah sorting), indeks ikut berubah dan React bisa bingung.

```jsx
// ✅ LEBIH BAIK - pakai ID data dari database
{daftarRelawan.map((relawan) => (
    <li key={relawan.id}>{relawan.nama}</li>
))}
```

---

## 4. Studi Kasus PMI: Tabel Riwayat Donor

Di Admin Panel PMI, halaman **Relawan** menampilkan tabel berisi data semua relawan pendonor darah. Mari kita bangun komponen tabel ini:

```jsx
// src/pages/RiwayatDonorPage.jsx

// Data simulasi (nantinya akan diambil dari server database)
const dataRelawan = [
    { id: "DON-01", nama: "Budi Santoso",   golDarah: "O",  totalDonor: 12, statusAktif: true },
    { id: "DON-02", nama: "Siti Rahayu",     golDarah: "A",  totalDonor: 5,  statusAktif: true },
    { id: "DON-03", nama: "Ahmad Fauzi",     golDarah: "B",  totalDonor: 8,  statusAktif: false },
    { id: "DON-04", nama: "Dewi Lestari",    golDarah: "AB", totalDonor: 20, statusAktif: true },
]

function RiwayatDonorPage() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Daftar Relawan Donor</h1>

            {/* Kartu tabel */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">

                {/* Header tabel */}
                <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                                ID
                            </th>
                            <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                                Nama Relawan
                            </th>
                            <th className="text-center px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                                Gol. Darah
                            </th>
                            <th className="text-center px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                                Total Donor
                            </th>
                            <th className="text-center px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                                Status
                            </th>
                        </tr>
                    </thead>

                    {/* Baris data - di-render menggunakan .map() */}
                    <tbody className="divide-y divide-slate-50">
                        {dataRelawan.map((relawan) => (
                            <tr key={relawan.id} className="hover:bg-slate-50 transition-colors">

                                {/* Kolom ID */}
                                <td className="px-6 py-4 text-xs font-mono text-gray-400">
                                    {relawan.id}
                                </td>

                                {/* Kolom Nama */}
                                <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                                    {relawan.nama}
                                </td>

                                {/* Kolom Golongan Darah */}
                                <td className="px-6 py-4 text-center">
                                    <span className="bg-red-50 text-red-700 border border-red-200 
                                                     px-2.5 py-0.5 rounded-full text-xs font-black">
                                        {relawan.golDarah}
                                    </span>
                                </td>

                                {/* Kolom Total Donor */}
                                <td className="px-6 py-4 text-center text-sm font-bold text-gray-700">
                                    {relawan.totalDonor}x
                                </td>

                                {/* Kolom Status - Conditional Rendering */}
                                <td className="px-6 py-4 text-center">
                                    {relawan.statusAktif ? (
                                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 
                                                         px-2.5 py-0.5 rounded-full text-xs font-bold">
                                            Aktif
                                        </span>
                                    ) : (
                                        <span className="bg-gray-50 text-gray-400 border border-gray-200 
                                                         px-2.5 py-0.5 rounded-full text-xs font-bold">
                                            Nonaktif
                                        </span>
                                    )}
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Footer tabel */}
                <div className="px-6 py-3 border-t border-slate-100 bg-slate-50">
                    <p className="text-xs text-gray-400">
                        Menampilkan {dataRelawan.length} relawan terdaftar
                    </p>
                </div>

            </div>
        </div>
    )
}

export default RiwayatDonorPage
```

---

## 5. Conditional Rendering (Menampilkan/Menyembunyikan Elemen)

Perhatikan di kolom Status di atas, kita menggunakan **conditional rendering** — menampilkan elemen berbeda berdasarkan kondisi. Ada dua cara populer:

### Cara 1: Ternary Operator `? :`
```jsx
{isAktif ? <span>Aktif</span> : <span>Nonaktif</span>}
```

### Cara 2: Logika AND `&&` (hanya tampilkan jika kondisi benar)
```jsx
{isKritis && <span className="text-red-600">⚠️ KRITIS!</span>}
{/* Jika isKritis = false, komponen tidak muncul sama sekali */}
```

---

## 6. Latihan Soal

Data stok darah di UDD PMI:
```javascript
const stokDarah = [
    { id: 1, golongan: "A",  jumlah: 25 },
    { id: 2, golongan: "B",  jumlah: 3 },
    { id: 3, golongan: "AB", jumlah: 8 },
    { id: 4, golongan: "O",  jumlah: 2 },
]
```
1. Buat komponen `TabelStok` yang merender data di atas menjadi tabel dengan 3 kolom: **Golongan**, **Jumlah**, **Status**.
2. Pada kolom Status: Jika `jumlah < 5`, tampilkan teks **"KRITIS"** dengan warna merah. Jika tidak, tampilkan **"AMAN"** dengan warna hijau.
3. Pastikan setiap baris memiliki props `key` menggunakan `id` dari data.

---

## 7. Kunci Jawaban

```jsx
// src/components/TabelStok.jsx
const stokDarah = [
    { id: 1, golongan: "A",  jumlah: 25 },
    { id: 2, golongan: "B",  jumlah: 3 },
    { id: 3, golongan: "AB", jumlah: 8 },
    { id: 4, golongan: "O",  jumlah: 2 },
]

function TabelStok() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                        <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">Golongan</th>
                        <th className="text-center px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">Jumlah</th>
                        <th className="text-center px-6 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {stokDarah.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 text-sm font-bold text-gray-800">{item.golongan}</td>
                            <td className="px-6 py-4 text-center text-sm font-black text-gray-900">{item.jumlah}</td>
                            <td className="px-6 py-4 text-center">
                                {item.jumlah < 5 ? (
                                    <span className="bg-red-50 text-red-700 border border-red-200 px-2.5 py-0.5 rounded-full text-xs font-bold">
                                        KRITIS
                                    </span>
                                ) : (
                                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs font-bold">
                                        AMAN
                                    </span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TabelStok
```
