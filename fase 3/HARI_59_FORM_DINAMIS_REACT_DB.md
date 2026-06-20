# Hari 59: Pengiriman Formulir Dinamis dari React ke DB
## Menyimpan Data Input Pengisian Stok Baru ke Database Backend dari Tampilan Web

Selamat datang di Hari 59! Hari ini kita akan mempelajari cara melakukan **Form Submission Dinamis** (pengiriman data formulir) dari Frontend React untuk disimpan secara permanen di database backend melalui API.

Kita akan merancang formulir pengisian data stok baru (hanya boleh diisi oleh `ADMIN_PMI`), membaca inputan dinamis petugas, melakukan pengiriman data berformat JSON menggunakan Axios, serta memperbarui tampilan list data di layar secara instan tanpa perlu memuat ulang browser.

---

## 1. Alur Sinkronisasi Form ke Database

### 💡 Analogi Dunia Nyata: "Menyetor Berkas Baru ke Rak Gudang"
Bayangkan Anda adalah petugas administrasi logistik PMI.
1. **Mengisi Berkas (State Form)**: Anda mengambil kertas formulir kosong, menulis nama golongan darah dan kuantitas kantong menggunakan pena. (Ini setara dengan mengisi state `golongan` dan `jumlah` di React).
2. **Mengantar Berkas (Request POST Axios)**: Anda berjalan ke loket penyerahan dan memberikan berkas tersebut ke petugas bagian dalam. (Menembak rute API `POST /api/stok`).
3. **Penyimpanan di Rak (Database)**: Petugas bagian dalam menyusun berkas tersebut di rak lemari penyimpanan besi. (Menyimpan data di database SQL via Prisma).
4. **Memperbarui Catatan Papan Tulis (Callback Refresh)**: Sesaat setelah disetujui, Anda langsung menuliskan angka pertambahan stok tersebut di papan tulis utama agar semua rekan kerja di ruangan bisa melihat total terbaru secara instan. (Meng-update state list atau memicu penarikan ulang data).

---

## 2. Studi Kasus PMI: Form Tambah Stok Darah oleh Petugas Admin

Mari kita buat formulir pengisian stok baru dengan visual premium dan integrasi pengiriman database.

### Kode Contoh Lengkap:

```jsx
// src/components/FormTambahStok.jsx
import React, { useState } from 'react';
import API from '../services/api'; // Axios instance ber-JWT
import { PlusCircle, Info } from 'lucide-react';

function FormTambahStok({ onStokBerhasilDitambahkan }) {
    const [golonganDarah, setGolonganDarah] = useState("O");
    const [jumlah, setJumlah] = useState("");
    const [loading, setLoading] = useState(false);
    const [pesanSukses, setPesanSukses] = useState("");
    const [pesanError, setPesanError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setPesanSukses("");
        setPesanError("");

        try {
            // 1. Kirim request POST ke backend dengan payload body JSON
            const respon = await API.post('/stok', {
                golonganDarah: golonganDarah,
                jumlah: parseInt(jumlah) // Wajib diconvert ke number agar lolos sensor Zod/Prisma
            });

            // 2. Beri umpan balik sukses di layar
            setPesanSukses(`Berhasil menambah ${jumlah} kantong Golongan ${golonganDarah}!`);
            setJumlah(""); // Bersihkan input teks jumlah

            // 3. Memicu fungsi callback dari halaman induk untuk me-refresh list data stok di layar
            if (onStokBerhasilDitambahkan) {
                onStokBerhasilDitambahkan(respon.data.dataBaru);
            }

        } catch (error) {
            // Tangkap pesan error dari Zod validator backend
            const detailError = error.response?.data?.errors;
            if (detailError && Array.isArray(detailError)) {
                setPesanError(detailError[0].pesan); // Ambil pesan error validasi pertama
            } else {
                setPesanError(error.response?.data?.pesan || "Akses Ditolak: Anda tidak memiliki wewenang!");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xs bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <div>
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Aksi Logistik</span>
                <h3 className="text-base font-black text-slate-800">Tambah Stok Masuk</h3>
            </div>

            {/* Pesan Alert */}
            {pesanSukses && (
                <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl">
                    ✓ {pesanSukses}
                </div>
            )}

            {pesanError && (
                <div className="text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 p-2.5 rounded-xl">
                    ⚠️ {pesanError}
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                <div className="space-y-1">
                    <label className="font-bold text-slate-500">Golongan Darah</label>
                    <select
                        value={golonganDarah}
                        onChange={(e) => setGolonganDarah(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none"
                    >
                        <option value="A">Golongan A</option>
                        <option value="B">Golongan B</option>
                        <option value="AB">Golongan AB</option>
                        <option value="O">Golongan O</option>
                    </select>
                </div>

                <div className="space-y-1">
                    <label className="font-bold text-slate-500">Jumlah (Kantong)</label>
                    <input
                        type="number"
                        required
                        min="1"
                        placeholder="Contoh: 15"
                        value={jumlah}
                        onChange={(e) => setJumlah(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-400"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-1.5 bg-slate-950 hover:bg-slate-900 text-white font-bold py-2.5 rounded-xl cursor-pointer disabled:opacity-50 transition-colors text-xs"
                >
                    <PlusCircle className="w-4 h-4" />
                    <span>{loading ? "Menyimpan ke DB..." : "Submit Stok"}</span>
                </button>
            </form>

            <div className="flex gap-1.5 text-[9px] text-slate-400 bg-slate-50 p-2 rounded-lg border border-slate-100">
                <Info className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                <p>Data disaring oleh sistem validasi Zod dan membutuhkan otorisasi role ADMIN_PMI.</p>
            </div>
        </div>
    );
}

export default FormTambahStok;
```

---

## 3. Latihan Soal Mandiri
1. Buatlah formulir pendaftaran relawan baru bernama `FormDaftarRelawan.jsx` di React.
2. Sediakan kolom input teks untuk `nama` dan dropdown select untuk `golongan` darah.
3. Kirimkan data tersebut menggunakan metode POST Axios ke API `/relawan`.
4. Jika pendaftaran berhasil, jalankan fungsi pembersih input dan munculkan notifikasi pendaftaran sukses di layar.

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode komponen solusi yang benar:

```jsx
// src/components/FormDaftarRelawan.jsx
import React, { useState } from 'react';
import API from '../services/api';

function FormDaftarRelawan({ onRelawanTerdaftar }) {
    const [nama, setNama] = useState("");
    const [golongan, setGolongan] = useState("O");
    const [sukses, setSukses] = useState(false);

    const kirimDataRelawan = async (e) => {
        e.preventDefault();
        setSukses(false);
        try {
            const respon = await API.post('/relawan', {
                nama: nama,
                golongan: golongan
            });

            setSukses(true);
            setNama(""); // Bersihkan input teks

            if (onRelawanTerdaftar) {
                onRelawanTerdaftar(respon.data.dataBaru);
            }
        } catch (error) {
            console.error("Registrasi relawan gagal:", error);
        }
    };

    return (
        <form onSubmit={kirimDataRelawan} className="p-5 bg-white border border-slate-200 rounded-2xl max-w-xs space-y-3 text-xs">
            <h4 className="text-xs font-bold text-slate-800">Daftar Relawan Donor</h4>
            
            {sukses && <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">Pendaftaran Relawan Sukses!</div>}

            <div className="space-y-1">
                <label className="text-slate-500 font-bold">Nama Relawan</label>
                <input
                    type="text"
                    required
                    placeholder="Nama Lengkap"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none"
                />
            </div>

            <div className="space-y-1">
                <label className="text-slate-500 font-bold">Golongan Darah</label>
                <select
                    value={golongan}
                    onChange={(e) => setGolongan(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none"
                >
                    <option value="A">Gol A</option>
                    <option value="B">Gol B</option>
                    <option value="AB">Gol AB</option>
                    <option value="O">Gol O</option>
                </select>
            </div>

            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg cursor-pointer">
                Registrasi Relawan
            </button>
        </form>
    );
}

export default FormDaftarRelawan;
```
*Mengapa parseInt() dipasang pada variabel jumlah sebelum dikirim?:* Karena tag input HTML bertipe `<input type="number">` tetap mengembalikan data berformat string teks (misal `"15"`) ke event handler React. Di sisi backend, validator Zod dan Prisma mewajibkan kolom jumlah bertipe angka bulat (`Int`). Melakukan `parseInt(jumlah)` di React menjamin data terkirim dengan format angka yang sah agar tidak ditolak backend.
*Apa fungsi callback onStokBerhasilDitambahkan?:* Berfungsi memberi tahu komponen induk (parent component) bahwa data baru telah berhasil terdaftar di server database. Komponen induk kemudian bisa langsung menyisipkan data baru tersebut ke dalam array state list utama di React, sehingga tampilan tabel list ter-update secara real-time tanpa perlu memicu muat ulang paksa browser web (refresh page).
