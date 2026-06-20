# Hari 57: Integrasi Auth JWT di Frontend React
## Mengelola Sesi Login, Menyimpan Token ke LocalStorage, dan Logout

Selamat datang di Hari 57! Hari ini kita akan merangkai alur **Login Lengkap** di sisi Frontend. 

Kita akan membuat formulir login React, menembakkan data email & sandi ke API backend menggunakan Axios Instance kita, menangkap token JWT yang dikirim balik oleh server, menyimpannya di memori browser (**LocalStorage**), dan menyusun tombol **Logout** untuk menghapus sesi.

---

## 1. Menyimpan Sesi di Browser

### 💡 Analogi Dunia Nyata: "Loker Penitipan Barang dengan Kunci Nomor"
Bayangkan Anda berkunjung ke perpustakaan digital PMI.
* Di meja resepsionis, Anda mendaftar dan diberi **kertas nomor PIN loker** (`token`).
* **Tanpa LocalStorage**: Setiap kali Anda ingin mengambil buku di dalam perpustakaan, Anda harus kembali ke meja resepsionis di depan untuk meminta nomor PIN baru karena Anda selalu lupa nomor PIN tersebut. (Sangat merepotkan).
* **Dengan LocalStorage**: Anda menempelkan kertas nomor PIN tersebut di balik casing HP Anda yang selalu Anda bawa ke mana-mana. Setiap kali pintu loker meminta PIN, Anda tinggal melirik HP Anda. PIN tersebut tetap tertempel aman di HP Anda bahkan setelah Anda tidur di rumah dan kembali lagi keesokan harinya.

`localStorage` adalah laci penyimpanan di dalam browser internet pengguna yang datanya tidak akan hilang meskipun browser ditutup atau komputer dimatikan.

---

## 2. Perintah Dasar LocalStorage
*   `localStorage.setItem('kunci', 'nilai')` $\rightarrow$ Menyimpan data teks ke dalam laci.
*   `localStorage.getItem('kunci')` $\rightarrow$ Mengambil data teks dari laci.
*   `localStorage.removeItem('kunci')` $\rightarrow$ Menghapus data dari laci (biasanya saat logout).

---

## 3. Studi Kasus PMI: Halaman Login Petugas UDD

Mari kita buat halaman login premium minimalis dengan styling Tailwind CSS yang terhubung langsung ke backend.

### Kode Contoh Lengkap:

```jsx
// src/pages/HalamanLogin.jsx
import React, { useState } from 'react';
import API from '../services/api'; // Axios instance yang telah kita buat kemarin

function HalamanLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [pesanError, setPesanError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLoginSubmit = async (e) => {
        e.preventDefault(); // Mencegah reload halaman browser
        setPesanError("");
        setLoading(true);

        try {
            // 1. Tembak API login backend
            const respon = await API.post('/login', { email, password });

            // 2. Ambil data token dan user dari respon sukses
            const { token, user } = respon.data;

            // 3. Simpan token & profil user ke dalam LocalStorage browser
            localStorage.setItem('token_donorku', token);
            localStorage.setItem('user_donorku', JSON.stringify(user));

            console.log("Login Sukses! Token tersimpan.");

            // 4. Arahkan pengguna masuk ke dalam Dashboard utama
            window.location.href = '/dashboard';

        } catch (error) {
            // Ambil pesan kesalahan dari backend
            const pesan = error.response?.data?.pesan || "Email atau password salah!";
            setPesanError(pesan);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
                
                {/* Header Judul */}
                <div className="text-center space-y-2">
                    <span className="text-[10px] font-black uppercase text-red-600 tracking-widest">UDD PMI LAMPUNG</span>
                    <h2 className="text-xl font-black text-slate-800">Masuk Portal Admin</h2>
                </div>

                {/* Pesan Kesalahan */}
                {pesanError && (
                    <div className="text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 p-3 rounded-xl text-center">
                        ⚠️ {pesanError}
                    </div>
                )}

                {/* Form Input */}
                <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
                    <div className="space-y-1">
                        <label className="font-bold text-slate-500">Alamat Email</label>
                        <input
                            type="email"
                            required
                            placeholder="nama@pmi.or.id"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:border-slate-400 focus:outline-none"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="font-bold text-slate-500">Kata Sandi</label>
                        <input
                            type="password"
                            required
                            placeholder="******"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:border-slate-400 focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-colors mt-2 disabled:opacity-50 cursor-pointer text-xs"
                    >
                        {loading ? "Membuka Kunci Gerbang..." : "Masuk Sistem"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default HalamanLogin;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah komponen tombol logout sederhana bernama `TombolLogout.jsx`.
2. Ketika diklik, hapus kunci `'token_donorku'` dan `'user_donorku'` dari `localStorage`.
3. Setelah terhapus, langsung alihkan arah halaman browser kembali ke `/login`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode komponen solusi yang benar:

```jsx
// src/components/TombolLogout.jsx
import React from 'react';

function TombolLogout() {
    const handleLogout = () => {
        // 1. Bersihkan laci penyimpanan browser
        localStorage.removeItem('token_donorku');
        localStorage.removeItem('user_donorku');

        console.log("Sesi berhasil diakhiri.");

        // 2. Tendang user ke halaman login
        window.location.href = '/login';
    };

    return (
        <button
            onClick={handleLogout}
            className="text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-4 py-2 rounded-xl transition-all cursor-pointer"
        >
            🚪 Keluar Sistem (Logout)
        </button>
    );
}

export default TombolLogout;
```
*Mengapa JSON.stringify() digunakan saat menyimpan profil user?:* Karena `localStorage` hanya mampu menampung tipe data berupa teks biasa (string). Objek profil user dari backend (yang berisi email, nama, dll) wajib diubah dulu menjadi string format teks JSON menggunakan `JSON.stringify(user)` sebelum disimpan, dan diubah kembali menjadi objek menggunakan `JSON.parse(localStorage.getItem('user_donorku'))` saat ingin dibaca kembali di React.
*Apakah cara penyimpanan token di LocalStorage ini 100% aman?:* LocalStorage sangat praktis dan mudah diprogram, namun rentan terhadap serangan pencurian token jika website kita tersusupi script berbahaya (XSS - Cross-Site Scripting). Untuk tingkat keamanan industri perbankan yang sangat ketat, token disarankan disimpan menggunakan mekanisme **HttpOnly Cookie** yang dikelola langsung oleh server backend di balik layar.
