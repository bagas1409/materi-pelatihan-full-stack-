# Hari 34: TypeScript dalam React
## Menambahkan Sistem Keamanan Tipe Data untuk Menghindari Layar Putih (Crash)

Selamat datang di Hari 34! Hari ini kita akan mempelajari **TypeScript** dalam React. 

Banyak pemula takut belajar TypeScript karena kompilernya yang sering cerewet dan memunculkan banyak garis merah kesalahan di kode editor. Namun, di proyek skala besar seperti sistem PMI, TypeScript adalah penyelamat nomor satu yang mencegah website mengalami mati total (crash layar putih) saat dipasang di internet.

---

## 1. Apa itu TypeScript?

### 💡 Analogi Dunia Nyata: "Pencocokan Golongan Darah Sebelum Transfusi"
Bayangkan Anda adalah petugas medis PMI yang sedang melakukan transfusi darah ke pasien bergolongan darah **A**.
* **Cara JavaScript (Bebas / Tanpa Aturan)**: Anda bebas mengambil kantong darah apapun di kulkas (misal golongan darah **B**) lalu memasukkannya ke tubuh pasien tanpa ada alarm peringatan di awal. Pasien akan mengalami komplikasi fatal di tengah jalan (Web crash saat dibuka user).
* **Cara TypeScript (Aman / Ada Cek Syarat)**: Sebelum jarum disuntikkan, sistem komputer di pintu kulkas membaca barcode kantong darah. Jika kantong yang Anda ambil bukan golongan darah **A**, pintu kulkas berbunyi alarm keras **"TIDAK COCOK!"** dan terkunci otomatis. Anda dipaksa menukarnya dengan kantong yang benar.

TypeScript adalah sistem pemeriksa keamanan. Ia memastikan data yang dikirim ke komponen React Anda (Props) memiliki tipe yang pas (apakah angka, teks, atau boolean) sebelum aplikasi dijalankan.

---

## 2. Mengenal `Interface` (Kontrak Cetakan Data)
Untuk menetapkan syarat tipe data pada sebuah objek, kita menggunakan kata kunci `interface`.

```typescript
interface IPendonor {
    nama: string;        // Harus berupa teks
    usia: number;        // Harus berupa angka
    apakahSehat: boolean; // Harus berupa benar/salah (true/false)
}
```

Jika nanti Anda mencoba menulis `{ nama: "Budi", usia: "Dua Puluh", apakahSehat: true }`, editor VS Code akan langsung mencoret merah kata `usia` karena Anda mengirim teks `"Dua Puluh"` padahal syaratnya adalah angka (`number`).

---

## 3. Studi Kasus PMI: Komponen Kartu Pendonor dengan Type Safety

Mari kita buat komponen React menggunakan TypeScript (`.tsx`) yang bertugas menampilkan informasi kartu relawan. Kita akan buat kontrak `interface` untuk Props-nya agar komponen tidak rusak jika ada data kosong atau salah ketik dikirim dari database.

### Kode Contoh Lengkap:

```tsx
// src/components/KartuRelawanTS.tsx
import React from 'react';

// 1. BUAT KONTRAK DATA (INTERFACE)
interface RelawanProps {
    id: string;
    nama: string;
    golonganDarah: 'A' | 'B' | 'AB' | 'O'; // Hanya boleh salah satu dari 4 huruf ini!
    totalDonor: number;
    apakahAktif: boolean;
    catatanMedis?: string; // Tanda tanya (?) artinya parameter ini opsional (boleh tidak diisi)
}

// 2. PASANG INTERFACE PADA PROPS KOMPONEN REACT
// React.FC singkatan dari React Functional Component
const KartuRelawanTS: React.FC<RelawanProps> = ({
    id,
    nama,
    golonganDarah,
    totalDonor,
    apakahAktif,
    catatanMedis = "Tidak ada catatan khusus" // Nilai default jika catatanMedis kosong
}) => {
    return (
        <div className="max-w-xs bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            
            {/* Header ID dan Status */}
            <div className="flex justify-between items-center text-[10px] font-bold">
                <span className="font-mono text-slate-400">{id}</span>
                <span className={`px-2 py-0.5 rounded-full border ${
                    apakahAktif 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                        : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}>
                    {apakahAktif ? "Aktif Donor" : "Istirahat"}
                </span>
            </div>

            {/* Nama & Golongan Darah */}
            <div>
                <h3 className="text-base font-black text-slate-800">{nama}</h3>
                <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">Golongan Darah:</span>
                    <span className="bg-red-600 text-white text-[10px] font-black px-1.5 py-0.2 rounded">
                        {golonganDarah}
                    </span>
                </div>
            </div>

            {/* Total Donasi */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs flex justify-between items-center">
                <span className="text-slate-500 font-medium">Sumbangsih Darah:</span>
                <span className="font-mono font-black text-slate-800">{totalDonor}x Donor</span>
            </div>

            {/* Catatan Medis */}
            <p className="text-[10px] text-slate-400 italic">
                * {catatanMedis}
            </p>

        </div>
    );
};

export default KartuRelawanTS;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah sebuah file komponen React TypeScript bernama `DetailSuhuTS.tsx` di `src/components/DetailSuhuTS.tsx`.
2. Buat kontrak `interface` bernama `SuhuKulkasProps` dengan ketentuan tipe data:
   * `nomorKulkas`: bertipe teks (`string`).
   * `derajatSuhu`: bertipe angka (`number`).
   * `apakahBatasAman`: bertipe boolean (`boolean`).
   * `lokasiGudang`: bertipe teks opsional (`string`).
3. Buat komponen visualnya yang menampilkan data-data di atas. Sediakan pesan peringatan merah jika status `apakahBatasAman` bernilai `false`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```tsx
// src/components/DetailSuhuTS.tsx
import React from 'react';

// Langkah 1: Tulis interface props dengan TypeScript ketat
interface SuhuKulkasProps {
    nomorKulkas: string;
    derajatSuhu: number;
    apakahBatasAman: boolean;
    lokasiGudang?: string; // Opsional
}

// Langkah 2: Terapkan interface pada komponen
const DetailSuhuTS: React.FC<SuhuKulkasProps> = ({
    nomorKulkas,
    derajatSuhu,
    apakahBatasAman,
    lokasiGudang = "Gudang Utama UDD"
}) => {
    return (
        <div className={`p-5 rounded-xl border max-w-xs ${
            apakahBatasAman ? 'bg-white border-slate-200' : 'bg-red-50 border-red-200'
        }`}>
            <h4 className="text-[10px] font-black uppercase text-slate-400">Sensor Refrigerator</h4>
            <p className="text-lg font-bold text-slate-800 mt-1">{nomorKulkas}</p>
            
            <div className="flex justify-between items-baseline mt-3 mb-2">
                <span className="text-3xl font-black font-mono">{derajatSuhu}°C</span>
                <span className="text-[10px] text-slate-400 font-semibold">{lokasiGudang}</span>
            </div>

            {/* Peringatan Darurat */}
            {!apakahBatasAman && (
                <p className="text-[9px] font-black text-red-600 bg-red-100/50 p-1.5 rounded text-center uppercase tracking-wide">
                    🚨 ALARM: SUHU DI LUAR KETENTUAN MEDIS!
                </p>
            )}
        </div>
    );
};

export default DetailSuhuTS;
```
*Mengapa dipasang tanda tanya (?) pada lokasiGudang?:* Tanda tanya ini membuat komponen menjadi fleksibel. Jika di database data lokasi kosong, program tidak akan mogok dan akan otomatis menggunakan nilai cadangan default `"Gudang Utama UDD"`.
*Apa keuntungan menggunakan React.FC<Props>?:* Memastikan tipe data argumen props yang masuk ke dalam fungsi dicocokkan dengan isi interface `SuhuKulkasProps` di komputer developer sebelum web tersebut dirilis ke publik.
