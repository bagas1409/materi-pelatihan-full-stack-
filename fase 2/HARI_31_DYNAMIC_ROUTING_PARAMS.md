# Hari 31: Dynamic Routing & URL Params di React Router
## Mengakses ID Dinamis di URL untuk Menampilkan Halaman Detail Relawan

Selamat datang di Hari 31! Hari ini kita akan mempelajari tentang **Dynamic Routing (Rute Dinamis)** dan Hook **`useParams`**. 

Teknik ini digunakan saat kita membuat halaman detail yang polanya sama namun isinya berbeda tergantung pada ID di alamat browser (misalnya halaman detail rekam medis pendonor `/relawan/1` atau `/relawan/2`).

---

## 1. Apa itu Dynamic Routing?

### 💡 Analogi Dunia Nyata: "Nomor Kamar Hotel Pasien"
Bayangkan Anda adalah dokter yang memeriksa pasien rawat inap di rumah sakit.
* Rumah sakit memiliki 100 kamar tidur. Namun, pintu kamar tidak dicpkan nama pasien secara permanen, melainkan dipasang plat nomor digital: **"Kamar Nomor: [Nomor_Kamar]"**.
* Ketika Anda membuka Kamar Nomor `12`, Anda akan melihat papan data pasien bernama **Budi**. Ketika Anda membuka Kamar Nomor `45`, Anda melihat papan data pasien bernama **Siti**.
* Anda tidak perlu membangun 100 gedung rumah sakit yang berbeda untuk 100 pasien. Anda hanya butuh **satu template kamar** yang isinya berubah secara dinamis berdasarkan nomor kamar yang Anda buka!

Di dunia web, nomor kamar ini dinamakan **URL Parameter (Params)**. Kita mendeklarasikannya menggunakan tanda titik dua (`:`) di dalam rute:

```jsx
<Route path="/relawan/:idRelawan" element={<HalamanDetail />} />
```
*Tanda `:idRelawan`* berarti bagian URL tersebut bernilai fleksibel (bisa diisi angka `1`, `"DON-90"`, atau teks apapun).

---

## 2. Cara Membaca ID Dinamis Menggunakan `useParams`
Untuk mengambil angka/teks ID yang sedang aktif di alamat browser, React Router menyediakan Hook khusus bernama `useParams`.

```javascript
import { useParams } from 'react-router-dom';
```

Di dalam komponen halaman detail:
```jsx
const { idRelawan } = useParams(); // Mengambil isi dari `:idRelawan` di URL
```

---

## 3. Studi Kasus PMI: Halaman Detail Rekam Medis Pendonor

Kita akan membuat sistem mini di mana kita memiliki daftar nama relawan. Ketika salah satu nama diklik, browser berpindah ke halaman detail khusus yang membaca ID dari URL, mencari data yang cocok di database tiruan, lalu menampilkan golongan darah dan riwayat donornya secara lengkap.

### Kode Contoh Lengkap:

```jsx
// src/components/DetailRelawanDemo.jsx
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

// 1. Database Tiruan Relawan (Simulasi Data)
const databaseRelawan = [
    { id: "DON-01", nama: "Budi Santoso", golDarah: "O", totalDonor: 12, alamat: "Pringsewu" },
    { id: "DON-02", nama: "Siti Rahayu", golDarah: "A", totalDonor: 5, alamat: "Bandar Lampung" },
    { id: "DON-03", nama: "Ahmad Fauzi", golDarah: "B", totalDonor: 8, alamat: "Gadingrejo" }
];

// === 2. HALAMAN DAFTAR RELAWAN ===
const HalamanListRelawan = () => {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 max-w-sm">
            <h3 className="text-xs font-black text-slate-400 uppercase mb-4">Daftar Relawan Terdaftar</h3>
            <ul className="space-y-2">
                {databaseRelawan.map((relawan) => (
                    <li key={relawan.id}>
                        {/* Navigasi Link ke alamat ID masing-masing */}
                        <Link 
                            to={`/relawan/${relawan.id}`}
                            className="flex justify-between items-center p-3 bg-slate-50 hover:bg-red-50 border border-slate-100 rounded-xl transition-colors text-xs font-bold text-slate-700"
                        >
                            <span>{relawan.nama}</span>
                            <span className="text-[10px] text-slate-400 font-mono">{relawan.id} →</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

// === 3. HALAMAN DETAIL (MEMBACA PARAMS) ===
const HalamanDetailRelawan = () => {
    // Membaca parameter :idRelawan dari URL browser saat ini
    const { idRelawan } = useParams();

    // Mencari data relawan di database tiruan yang ID-nya cocok
    const dataKetemu = databaseRelawan.find(r => r.id === idRelawan);

    // Jika ID di URL tidak ada di database tiruan kita
    if (!dataKetemu) {
        return (
            <div className="p-6 bg-red-50 text-red-700 rounded-2xl border text-xs font-bold">
                ⚠️ Error: Data relawan dengan ID {idRelawan} tidak ditemukan!
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl border border-red-200 shadow-md max-w-sm">
            <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-mono text-slate-400 font-semibold">{dataKetemu.id}</span>
                <Link to="/" className="text-xs font-bold text-red-600 hover:underline">← Kembali</Link>
            </div>
            
            <h2 className="text-lg font-black text-slate-800">{dataKetemu.nama}</h2>
            
            <div className="mt-4 space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-4">
                <div className="flex justify-between">
                    <span>Golongan Darah:</span>
                    <span className="font-black text-red-600">{dataKetemu.golDarah}</span>
                </div>
                <div className="flex justify-between">
                    <span>Total Donor:</span>
                    <span className="font-bold text-slate-800">{dataKetemu.totalDonor} Kali</span>
                </div>
                <div className="flex justify-between">
                    <span>Alamat Wilayah:</span>
                    <span className="font-bold text-slate-800">{dataKetemu.alamat}</span>
                </div>
            </div>
        </div>
    );
};

// === 4. ROUTING SETUP ===
function DetailRelawanDemo() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HalamanListRelawan />} />
                {/* Mendeklarasikan parameter dinamis idRelawan */}
                <Route path="/relawan/:idRelawan" element={<HalamanDetailRelawan />} />
            </Routes>
        </BrowserRouter>
    );
}

export default DetailRelawanDemo;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah halaman detail kulkas darah berdasarkan kode rak di `src/components/DetailRakKulkas.jsx`.
2. Gunakan rute dinamis `/rak/:kodeRak`.
3. Buat database tiruan sederhana berisi data rak:
   ```javascript
   const dataKulkas = [
       { rak: "A1", kapasitas: "100 Kantong", isi: "WB (Whole Blood)" },
       { rak: "B2", kapasitas: "50 Kantong", isi: "PRC (Red Cells)" }
   ];
   ```
4. Di halaman detail, baca parameter `kodeRak` dari URL browser. 
5. Tampilkan informasi kapasitas dan tipe isi kantong darah rak tersebut. Berikan pesan kesalahan jika kode rak di URL tidak terdaftar di database.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```jsx
// src/components/DetailRakKulkas.jsx
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

const dataKulkas = [
    { rak: "A1", kapasitas: "100 Kantong", isi: "WB (Whole Blood)" },
    { rak: "B2", kapasitas: "50 Kantong", isi: "PRC (Red Cells)" }
];

const InfoRakDetail = () => {
    const { kodeRak } = useParams();
    const rakDitemukan = dataKulkas.find(r => r.rak === kodeRak);

    if (!rakDitemukan) {
        return <div className="p-4 bg-red-50 text-red-700 text-xs font-bold rounded-xl">Rak {kodeRak} Tidak Terdaftar!</div>;
    }

    return (
        <div className="p-6 bg-white border border-slate-200 rounded-2xl max-w-xs shadow-sm">
            <h3 className="text-xs font-black text-slate-400 uppercase">Detail Lokasi Refrigerator</h3>
            <p className="text-2xl font-black text-slate-800 mt-2 mb-4">Rak {rakDitemukan.rak}</p>
            <div className="text-xs space-y-2 border-t pt-4 border-slate-100">
                <p><span className="text-slate-400">Kapasitas:</span> <span className="font-bold text-slate-800">{rakDitemukan.kapasitas}</span></p>
                <p><span className="text-slate-400">Tipe Komponen:</span> <span className="font-bold text-red-600">{rakDitemukan.isi}</span></p>
            </div>
        </div>
    );
};

function DetailRakKulkas() {
    return (
        <BrowserRouter>
            <div className="p-4 space-y-4">
                <div className="flex gap-2 text-xs">
                    <Link to="/rak/A1" className="bg-slate-100 p-2 rounded font-bold">Buka Rak A1</Link>
                    <Link to="/rak/B2" className="bg-slate-100 p-2 rounded font-bold">Buka Rak B2</Link>
                    <Link to="/rak/C3" className="bg-slate-100 p-2 rounded font-bold">Buka Rak C3 (Kosong)</Link>
                </div>
                <Routes>
                    <Route path="/rak/:kodeRak" element={<InfoRakDetail />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default DetailRakKulkas;
```
*Mengapa tanda titik dua (:) wajib dipasang sebelum nama parameter di Route path?* Tanda titik dua memberitahu React Router bahwa kata setelahnya adalah **kunci nama variabel (placeholder)**, bukan teks alamat mentah. Jika Anda menulis `/rak/kodeRak` (tanpa titik dua), maka halaman detail hanya akan muncul jika pengguna mengetik persis `/rak/kodeRak` di browser.
*Apa return value jika data tidak ditemukan dengan .find()?* Nilainya adalah `undefined`. Oleh sebab itu kita wajib menggunakan pengondisian `if (!rakDitemukan)` untuk menghindari error pemanggilan property objek yang kosong (seperti membaca `undefined.kapasitas` yang bisa memicu layar putih/crash).
