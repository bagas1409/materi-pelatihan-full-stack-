# Hari 22: Event Handling & Form Binding
## Studi Kasus: Form Input Pencatatan Donasi Darah Baru

Selamat datang di Hari 22! Hari ini kita akan belajar cara berinteraksi dengan pengguna melalui **Event Handling** (menangkap klik, ketikan, dll) dan melakukan **Form Binding** (menyambungkan kolom input formulir dengan state React).

---

## 1. Apa itu Event Handling di React?
Di HTML biasa, kita menulis event huruf kecil seperti `onclick="..."`. 
Di React, kita menggunakan **camelCase** seperti `onClick` atau `onChange`, dan kita mengirimkan fungsi JavaScript secara langsung di dalamnya:

```jsx
const handleKlik = () => alert("Pintu kulkas terkunci!");

return (
    <button onClick={handleKlik}>Kunci</button>
);
```

---

## 2. Mengenal Controlled Components (Form Binding)
Di HTML biasa, elemen `<input>` menyimpan nilainya sendiri di dalam browser secara tersembunyi.
Di React, agar data input 100% aman dan bisa divalidasi dengan mudah, kita harus mengambil alih kendali input tersebut menggunakan **State**. Ini disebut **Controlled Components**.

Ada 2 langkah utama:
1. Hubungkan atribut `value` pada input dengan variabel `state`.
2. Hubungkan atribut `onChange` pada input dengan fungsi pengubah `state` menggunakan parameter event bawaan browser (`e.target.value`).

```jsx
const [nama, setNama] = useState("");

return (
    <input 
        type="text" 
        value={nama} 
        onChange={(e) => setNama(e.target.value)} 
    />
);
```

---

## 3. Studi Kasus PMI: Form Input Donasi Darah Baru
Mari kita bangun formulir pendaftaran donor darah sederhana yang mencatat nama relawan dan golongan darah pilihan, lalu ketika formulir di-submit, data tersebut ditambahkan ke daftar antrean.

### Kode Contoh:
```jsx
// src/components/FormDonorBaru.jsx
import { useState } from 'react';

function FormDonorBaru() {
    // 1. Definisikan state untuk menyimpan input formulir
    const [namaRelawan, setNamaRelawan] = useState("");
    const [golonganDarah, setGolonganDarah] = useState("A");
    
    // State untuk menyimpan daftar relawan terdaftar
    const [daftarAntrean, setDaftarAntrean] = useState([]);

    // 2. Fungsi penangan saat form di-submit
    const handleSubmit = (e) => {
        e.preventDefault(); // Mencegah reload halaman browser otomatis!

        if (namaRelawan.trim() === "") {
            alert("Nama relawan tidak boleh kosong!");
            return;
        }

        // Buat objek data baru
        const dataBaru = {
            id: Date.now(), // ID unik menggunakan timestamp
            nama: namaRelawan,
            golongan: golonganDarah
        };

        // Tambahkan ke array daftarAntrean menggunakan spread operator (...)
        setDaftarAntrean([...daftarAntrean, dataBaru]);

        // Reset input form ke kosong
        setNamaRelawan("");
    };

    return (
        <div className="max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Input Donor Darah Baru</h3>
            
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 mb-6">
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Nama Relawan</label>
                    <input
                        type="text"
                        placeholder="Contoh: Budi Santoso"
                        value={namaRelawan}
                        onChange={(e) => setNamaRelawan(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-red-500"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Golongan Darah</label>
                    <select
                        value={golonganDarah}
                        onChange={(e) => setGolonganDarah(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-red-500"
                    >
                        <option value="A">Golongan A</option>
                        <option value="B">Golongan B</option>
                        <option value="AB">Golongan AB</option>
                        <option value="O">Golongan O</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors"
                >
                    💾 Simpan Antrean Donor
                </button>
            </form>

            {/* List antrean hasil input */}
            <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">Antrean Relawan Saat Ini ({daftarAntrean.length})</h4>
                {daftarAntrean.length === 0 ? (
                    <p className="text-xs text-gray-400 italic">Belum ada antrean masuk.</p>
                ) : (
                    <ul className="space-y-2">
                        {daftarAntrean.map((item) => (
                            <li key={item.id} className="flex justify-between items-center bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 text-sm">
                                <span className="font-semibold text-gray-700">{item.nama}</span>
                                <span className="bg-red-100 text-red-700 text-[10px] font-black px-2 py-0.5 rounded-full">{item.golongan}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default FormDonorBaru;
```

---

## 4. Latihan Soal
1. Buatlah komponen bernama `FormSuhu` di dalam file `src/components/FormSuhu.jsx`.
2. Sediakan satu kolom input bertipe angka (`type="number"`) untuk mencatat derajat suhu kulkas darah saat ini.
3. Hubungkan input tersebut ke state `suhuInput`.
4. Tambahkan teks dinamis di bawah formulir:
   * Jika suhu di bawah `2` atau di atas `6`, cetak teks tebal berwarna merah: **"STATUS: BAHAYA! Suhu di luar ambang batas (2°C - 6°C)"**.
   * Jika suhu aman antara `2` sampai `6`, cetak teks berwarna hijau: **"STATUS: AMAN"**.

---

## 5. Kunci Jawaban Soal
```jsx
// src/components/FormSuhu.jsx
import { useState } from 'react';

function FormSuhu() {
    const [suhuInput, setSuhuInput] = useState(4); // Suhu default 4°C

    // Parsing string input ke float
    const suhuNumeric = parseFloat(suhuInput) || 0;
    const isBahaya = suhuNumeric < 2 || suhuNumeric > 6;

    return (
        <div className="max-w-xs bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Input Suhu Refrigerator</h3>
            
            <input
                type="number"
                step="0.1"
                value={suhuInput}
                onChange={(e) => setSuhuInput(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none mb-4"
            />

            <div>
                {isBahaya ? (
                    <p className="text-xs font-bold text-red-600 uppercase tracking-wide">
                        🚨 STATUS: BAHAYA! Suhu di luar ambang batas (2°C - 6°C)
                    </p>
                ) : (
                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                        ✅ STATUS: SUHU NORMAL (AMAN)
                    </p>
                )}
            </div>
        </div>
    );
}

export default FormSuhu;
```
