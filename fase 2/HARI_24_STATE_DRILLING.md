# Hari 24: Sinkronisasi State & Mengatasi Props Drilling
## Studi Kasus: Membagikan Antrean Donor Terbaru ke Panel Samping (State Lifting)

Selamat datang di Hari 24! Hari ini kita akan belajar tentang **State Lifting (Menaikkan State)**. Konsep ini digunakan ketika dua komponen yang bertetangga butuh menggunakan data yang sama, atau ingin menyinkronkan perubahan data mereka secara instan.

---

## 1. Apa itu State Lifting?
Bayangkan di kantor UDD PMI ada dua layar monitor:
1. **Layar A**: Layar input pendaftaran donor (dikendalikan oleh resepsionis).
2. **Layar B**: Layar pemanggil nomor antrean (ada di ruang tunggu).

Bagaimana agar ketika resepsionis menekan tombol simpan di Layar A, nama pendonor baru langsung muncul di Layar B secara instan?
* Di React, jika data disimpan di dalam komponen Resepsionis saja, komponen Ruang Tunggu tidak akan bisa membacanya.
* Solusinya: **Kita menaikkan state (Lifting State Up)** ke komponen induk yang membungkus kedua komponen tersebut (misalnya komponen `DashboardLayout`). State daftar antrean diletakkan di Induk, lalu disalurkan ke bawah ke anak-anaknya via **Props**.

---

## 2. Masalah "Props Drilling"
Jika struktur aplikasi kita memiliki susunan hierarki yang sangat dalam (misal: Induk $\rightarrow$ Anak $\rightarrow$ Cucu $\rightarrow$ Cicit), mengirimkan props dari atas sampai ke bawah secara manual baris demi baris akan membuat kode kita sangat kotor. 

Hal ini disebut **Props Drilling**. Besok di Hari 25 kita akan belajar cara modern untuk memotong kompas Props Drilling ini menggunakan *Context API*. Hari ini kita harus menguasai dasar jalurnya terlebih dahulu.

---

## 3. Studi Kasus PMI: Sinkronisasi Pendaftar dengan List Dashboard
Mari kita buat struktur sederhana di mana komponen `DashboardPMI` bertindak sebagai Induk. Di dalamnya terdapat komponen `InputPanel` (untuk mengetik data) dan `ViewPanel` (untuk melihat data antrean saat ini).

### Kode Contoh:
```jsx
// src/components/LiftingStateDemo.jsx
import { useState } from 'react';

// === 1. KOMPONEN ANAK A: INPUT PANEL ===
function InputPanel({ onTambahDonor }) {
    const [namaInput, setNamaInput] = useState("");

    const handleKirim = () => {
        if (namaInput.trim() !== "") {
            onTambahDonor(namaInput); // Panggil fungsi kiriman dari Induk
            setNamaInput(""); // Kosongkan input
        }
    };

    return (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Loket Pendaftaran</h4>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={namaInput}
                    onChange={(e) => setNamaInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm bg-white"
                    placeholder="Nama calon..."
                />
                <button
                    onClick={handleKirim}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 rounded-lg text-xs"
                >
                    + Daftar
                </button>
            </div>
        </div>
    );
}

// === 2. KOMPONEN ANAK B: VIEW PANEL ===
function ViewPanel({ listDaftar }) {
    return (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Antrean Terkini</h4>
            {listDaftar.length === 0 ? (
                <p className="text-xs text-gray-400 italic">Antrean kosong.</p>
            ) : (
                <ol className="list-decimal list-inside text-xs text-gray-700 space-y-1">
                    {listDaftar.map((nama, i) => (
                        <li key={i} className="font-semibold">{nama}</li>
                    ))}
                </ol>
            )}
        </div>
    );
}

// === 3. KOMPONEN INDUK UTAMA ===
function LiftingStateDemo() {
    // State diletakkan di Induk agar bisa dibagikan
    const [antreanGlobal, setAntreanGlobal] = useState([]);

    const tambahKeAntreanGlobal = (namaBaru) => {
        setAntreanGlobal([...antreanGlobal, namaBaru]);
    };

    return (
        <div className="max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
                Sistem Sinkronisasi UDD
            </h3>
            
            {/* Kirim fungsi pengubah data ke Anak A */}
            <InputPanel onTambahDonor={tambahKeAntreanGlobal} />

            {/* Kirim data state ke Anak B */}
            <ViewPanel listDaftar={antreanGlobal} />
        </div>
    );
}

export default LiftingStateDemo;
```

---

## 4. Latihan Soal
1. Buatlah komponen induk bernama `KontrolUtama` di `src/components/KontrolUtama.jsx`.
2. Deklarasikan state bernama `stokGlobal` bernilai `10` di komponen `KontrolUtama`.
3. Buat dua komponen anak di dalam file yang sama (atau terpisah):
   * Komponen `TombolEdit`: berisi tombol "+" yang jika ditekan memicu fungsi bertambahnya `stokGlobal` sebesar `1`.
   * Komponen `LayarMonitor`: menampilkan teks ukuran besar: **"Total Stok Saat Ini: [stokGlobal]"**.
4. Susun kedua komponen anak tersebut di dalam `KontrolUtama` dan hubungkan datanya menggunakan props.

---

## 5. Kunci Jawaban Soal
```jsx
// src/components/KontrolUtama.jsx
import { useState } from 'react';

// Anak A
function TombolEdit({ onTambah }) {
    return (
        <button
            onClick={onTambah}
            className="w-full bg-slate-100 hover:bg-slate-200 text-gray-700 font-bold py-2 px-4 rounded-xl text-xs"
        >
            ➕ Tambah 1 Kantong Darah
        </button>
    );
}

// Anak B
function LayarMonitor({ nilaiStok }) {
    return (
        <div className="text-center py-4 bg-red-50 rounded-xl border border-red-100">
            <p className="text-[10px] text-red-500 uppercase font-black tracking-wider">Monitor Utama UDD</p>
            <p className="text-3xl font-black text-red-700 mt-1">{nilaiStok} Kantong</p>
        </div>
    );
}

// Induk
function KontrolUtama() {
    const [stokGlobal, setStokGlobal] = useState(10);

    const tambahStok = () => {
        setStokGlobal(stokGlobal + 1);
    };

    return (
        <div className="max-w-xs bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-4">
            <LayarMonitor nilaiStok={stokGlobal} />
            <TombolEdit onTambah={tambahStok} />
        </div>
    );
}

export default KontrolUtama;
```
