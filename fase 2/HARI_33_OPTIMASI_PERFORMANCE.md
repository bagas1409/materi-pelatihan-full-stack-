# Hari 33: Optimasi Performa dengan `useMemo` & `useCallback`
## Mencegah Komputasi Berat Berulang-ulang saat Memfilter Ribuan Relawan

Selamat datang di Hari 33! Hari ini kita akan mempelajari dua Hook optimasi performa penting di React: **`useMemo`** dan **`useCallback`**.

Biasanya, setiap kali state di halaman web berubah, React akan menggambar ulang seluruh komponen dari atas ke bawah. Jika komponen Anda melakukan tugas matematika yang berat (seperti memfilter atau menyortir 5.000 data relawan), web Anda akan terasa patah-patah (*lag*) setiap kali mengetik satu huruf di kolom pencarian. Kita akan belajar cara menyimpan hasil hitungan lama di memori (caching) agar tidak dihitung ulang sia-sia.

---

## 1. MENGINGAT DATA DENGAN `useMemo`

### 💡 Analogi Dunia Nyata: "Menghitung Total Stok dengan Buku Cacatan"
Bayangkan Anda ditugaskan menghitung jumlah total 10.000 kantong darah di gudang UDD PMI.
* Proses menghitung membutuhkan waktu 10 menit.
* **Cara Bodoh (Tanpa useMemo)**: Setiap kali ada tamu bertanya: *"Berapa jumlah stok?"*, Anda masuk ke gudang dan menghitung ulang satu per satu dari awal selama 10 menit, padahal tidak ada barang baru yang masuk.
* **Cara Pintar (Dengan useMemo)**: Anda menghitung sekali di pagi hari, mencatat hasilnya di papan tulis: **"Total: 450"**. Selama tidak ada pengiriman barang baru, Anda cukup menjawab dengan melihat angka di papan tulis secara instan. Anda baru menghitung ulang ke gudang jika isi gudang berubah (*dependency*).

Di React, papan tulis pengingat nilai hitungan ini disebut **`useMemo`**.

```javascript
// Contoh: totalStok hanya dihitung ulang jika array 'daftarBarang' berubah
const totalStok = useMemo(() => {
    return hitungRumusMatematikaRumit(daftarBarang);
}, [daftarBarang]);
```

---

## 2. MENGINGAT FUNGSI DENGAN `useCallback`

### 💡 Analogi Dunia Nyata: "Membagikan Kartu Nama yang Sama"
Di JavaScript, fungsi sebenarnya adalah sebuah objek. Setiap kali React menggambar ulang layar, React akan **membuat ulang fungsi baru di memori** meskipun isi perintah fungsi tersebut tidak berubah sama sekali.
* **Analogi**: Setiap kali bertemu relawan, Anda mencetak kartu nama baru dari printer kertas, menulis nama Anda, lalu membagikannya. Ini membuang tinta printer dan kertas.
* **Solusi**: Anda mencetak 1.000 lembar kartu nama di awal, lalu membagikan kartu nama fisik yang sama ke semua orang.
* Di React, teknik menghemat memori pembuatan ulang fungsi ini menggunakan **`useCallback`**.

---

## 3. Studi Kasus PMI: Filter Pencarian Kompleks Riwayat Relawan

Kita memiliki daftar 3.000 relawan. Kita ingin memfilter data tersebut berdasarkan nama yang diketik oleh petugas secara real-time di kolom pencarian.

### Kode Contoh Lengkap:

```jsx
// src/components/FilterRelawanOptimized.jsx
import { useState, useMemo, useCallback } from 'react';

// Data simulasi relawan dalam jumlah banyak
const databaseRelawanBesar = Array.from({ length: 1000 }, (_, i) => ({
    id: `DON-${i + 1}`,
    nama: i % 2 === 0 ? `Budi Santoso ${i}` : `Siti Rahayu ${i}`,
    golDarah: ["A", "B", "AB", "O"][i % 4],
    totalDonor: (i * 3) % 25
}));

function FilterRelawanOptimized() {
    const [kataKunci, setKataKunci] = useState("");
    const [filterGolongan, setFilterGolongan] = useState("SEMUA");
    const [apakahTemaGelap, setApakahTemaGelap] = useState(false);

    // 1. USEMEMO: Menyaring data relawan.
    // Proses pencarian 1000 data ini HANYA berjalan jika 'kataKunci' atau 'filterGolongan' berubah.
    // Jika kita menekan tombol "Ganti Tema Tampilan" (state 'apakahTemaGelap' berubah),
    // React tidak akan membuang waktu memfilter ulang 1000 data ini karena hasilnya dijamin sama!
    const hasilFilterDaftar = useMemo(() => {
        console.log("Menyaring 1000 data relawan..."); // Lihat konsol log Anda
        return databaseRelawanBesar.filter((relawan) => {
            const cocokNama = relawan.nama.toLowerCase().includes(kataKunci.toLowerCase());
            const cocokGol = filterGolongan === "SEMUA" || relawan.golDarah === filterGolongan;
            return cocokNama && cocokGol;
        });
    }, [kataKunci, filterGolongan]); // Hanya berputar jika filter berubah


    // 2. USECALLBACK: Membuat fungsi kiriman tombol agar tidak dibuat ulang di memori RAM
    const resetFormFilter = useCallback(() => {
        setKataKunci("");
        setFilterGolongan("SEMUA");
    }, []); // Array kosong = fungsi di-caching selamanya di memori

    return (
        <div className={`p-6 rounded-3xl border max-w-md space-y-4 transition-colors ${
            apakahTemaGelap ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-800 border-slate-200'
        }`}>
            <div className="flex justify-between items-center">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Pencarian Relawan</h3>
                <button 
                    onClick={() => setApakahTemaGelap(!apakahTemaGelap)}
                    className="text-[10px] bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded"
                >
                    💡 Mode Tampilan
                </button>
            </div>

            {/* Input Filter */}
            <div className="flex gap-2 text-xs">
                <input
                    type="text"
                    placeholder="Ketik nama relawan..."
                    value={kataKunci}
                    onChange={(e) => setKataKunci(e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-xl bg-transparent"
                />
                
                <select
                    value={filterGolongan}
                    onChange={(e) => setFilterGolongan(e.target.value)}
                    className="px-3 py-2 border rounded-xl bg-transparent"
                >
                    <option value="SEMUA">Semua Gol</option>
                    <option value="A">Gol A</option>
                    <option value="B">Gol B</option>
                    <option value="AB">Gol AB</option>
                    <option value="O">Gol O</option>
                </select>
            </div>

            {/* Total Data Hasil Filter */}
            <p className="text-[10px] font-bold text-slate-400">
                Ditemukan: {hasilFilterDaftar.length} data relawan.
            </p>

            {/* Tampilkan List Hasil Filter */}
            <div className="max-h-[150px] overflow-y-auto border border-slate-100 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {hasilFilterDaftar.slice(0, 5).map((r) => (
                    <div key={r.id} className="p-2.5 flex justify-between font-medium">
                        <span>{r.nama}</span>
                        <span className="font-black text-red-600">{r.golDarah}</span>
                    </div>
                ))}
            </div>

            <button
                onClick={resetFormFilter}
                className="w-full text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 py-2 rounded-xl transition-colors"
            >
                Reset Filter
            </button>
        </div>
    );
}

export default FilterRelawanOptimized;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah komponen bernama `KalkulatorDonasi` di `src/components/KalkulatorDonasi.jsx`.
2. Diberikan data nominal rupiah sumbangan PMI: `[50000, 100000, 25000, 200000]`.
3. Buat state untuk melacak nama admin pembuka halaman: `const [namaAdmin, setNamaAdmin] = useState("Andi")`.
4. Gunakan **`useMemo`** untuk menjumlahkan seluruh nominal di array sumbangan tersebut. 
5. Tambahkan tombol untuk mengubah `namaAdmin` menjadi `"Budi"`. Perhatikan konsol log Anda: pastikan proses penjumlahan sumbangan **tidak berjalan ulang** saat Anda mengganti nama admin (karena data array sumbangan tidak berubah).

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```jsx
// src/components/KalkulatorDonasi.jsx
import { useState, useMemo } from 'react';

function KalkulatorDonasi() {
    const [namaAdmin, setNamaAdmin] = useState("Andi");
    const daftarDonasi = useMemo(() => [50000, 100000, 25000, 200000], []);

    // Gunakan useMemo untuk menjumlahkan total nominal rupiah
    const totalUangMasuk = useMemo(() => {
        console.log("MATEMATIKA: Menjumlahkan total nominal uang masuk...");
        return daftarDonasi.reduce((total, nominal) => total + nominal, 0);
    }, [daftarDonasi]); // Hanya dihitung ulang jika daftarDonasi berubah

    return (
        <div className="p-6 bg-white border border-slate-200 rounded-2xl max-w-xs shadow-sm space-y-4">
            <div className="text-xs">
                <p className="text-slate-400">Petugas Monitor:</p>
                <p className="font-bold text-slate-800">{namaAdmin}</p>
            </div>
            
            <div className="border-t border-slate-100 pt-4">
                <p className="text-[10px] text-slate-400 uppercase font-bold">Total Donasi Terkumpul</p>
                <p className="text-2xl font-black text-emerald-600 font-mono mt-1">Rp {totalUangMasuk.toLocaleString()}</p>
            </div>

            <button
                onClick={() => setNamaAdmin(namaAdmin === "Andi" ? "Budi" : "Andi")}
                className="w-full text-xs font-bold bg-slate-100 hover:bg-slate-200 py-2 rounded-lg transition-colors"
            >
                🔄 Switch Akun Petugas
            </button>
        </div>
    );
}

export default KalkulatorDonasi;
```
*Mengapa log "MATEMATIKA..." hanya muncul satu kali di console saat tombol switch akun diklik berulang kali?* Karena parameter array sumbangan `daftarDonasi` dibungkus `useMemo` sehingga referensi memorinya dipertahankan. Ketika state `namaAdmin` dirubah, React memicu re-render komponen, namun karena `daftarDonasi` tidak berubah nilainya, `useMemo` langsung mengambil angka total Rp 375,000 dari memori *cache* tanpa menjalankan perulangan penjumlahan `.reduce()` dari nol lagi.
*Kapan saat terbaik tidak perlu menggunakan useMemo?* Jika proses perhitungan matematisnya sangat kecil dan ringan (misal hanya pertambahan `2 + 3`), menggunakan `useMemo` justru akan memperlambat performa karena React membutuhkan memori ekstra untuk mengawasi dependency array. Gunakan `useMemo` khusus untuk operasi array panjang (looping berulang) atau manipulasi data kompleks.
