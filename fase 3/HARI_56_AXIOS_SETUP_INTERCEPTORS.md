# Hari 56: Setup Axios Instance & Response Interceptors di React
## Mengonfigurasi Klien HTTP Agar Otomatis Menyisipkan Token JWT ke Setiap Request

Selamat datang di Hari 56! Hari ini kita memasuki materi **Integrasi Frontend-Backend**. 

Kemarin kita sudah mempelajari cara mengamankan rute backend menggunakan satpam token JWT (Auth Guard). Di sisi Frontend (React), jika kita memanggil API menggunakan perintah bawaan browser `fetch()`, kita terpaksa mengetik ulang header Authorization (`Bearer [token]`) secara manual di puluhan file komponen React. Hari ini kita akan belajar menggunakan **Axios** dan membuat **Interceptors** agar token JWT disisipkan secara otomatis di balik layar.

---

## 1. Apa itu Axios dan Interceptors?

### 💡 Analogi Dunia Nyata: "Petugas Kurir Ekspedisi Langganan"
Bayangkan Anda adalah manajer logistik Rumah Sakit Swasta yang rutin mengirimkan surat permintaan darah ke kantor PMI.
* **Tanpa Axios Interceptor (Kurir Lepas)**: Setiap kali ingin mengirim surat, Anda harus memanggil kurir baru, mengajari dia alamat jalan ke PMI, menempelkan stempel keamanan RS di amplopnya secara manual, dan menjelaskan aturan pengiriman berkali-kali. (Sangat lelah).
* **Dengan Axios Interceptor (Kurir Kantor Tetap)**: Anda menyewa satu kurir kantor tetap (**Axios Instance**). 
  * Anda memberikan instruksi awal: *"Tiap kali saya menyuruhmu mengirim berkas ke PMI, tolong otomatis tempelkan stempel logo RS dan tanda tangan saya di atas amplopnya sebelum kamu berangkat"* (**Request Interceptor**).
  * Anda juga memberi tahu: *"Jika sesampainya di sana pihak PMI berkata surat jalan kedaluwarsa, tolong langsung telepon saya untuk meminta tanda tangan baru tanpa saya perlu memesan kurir dari awal lagi"* (**Response Interceptor**).

---

## 2. Cara Kerja Axios Interceptor di React
Dengan Axios, kita membuat satu pintu gerbang komunikasi (Client HTTP) yang sudah disetel dengan alamat server backend kita (`baseURL`).

1.  **Request Interceptor**: Berfungsi mencegat paket data yang *akan dikirim* dari React ke server. Ia bertugas mengambil token JWT dari memori HP/Browser (`localStorage`), lalu menempelkannya ke Header `Authorization`.
2.  **Response Interceptor**: Berfungsi mencegat paket data yang *baru datang* dari server sebelum diserahkan ke komponen React. Jika server membalas dengan status `401` (Unauthorized/Token kadaluarsa), interceptor bisa langsung mengusir pengguna ke halaman Login.

---

## 3. Studi Kasus PMI: Setup Axios Terpusat (`api.js`)

Mari kita buat konfigurasi Axios terpusat untuk proyek React kita.

### Langkah 1: Instal Axios di Folder Frontend
```bash
npm install axios
```

### Langkah 2: Kode Contoh Implementasi Lengkap

```javascript
// src/services/api.js
import axios from 'axios';

// 1. Buat instansi Axios dengan konfigurasi dasar
const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Alamat backend Express kita
    timeout: 10000, // Batas waktu tunggu respon (10 detik)
    headers: {
        'Content-Type': 'application/json'
    }
});

// 2. REQUEST INTERCEPTOR: Otomatis menempelkan token JWT sebelum dikirim
API.interceptors.request.use(
    (config) => {
        // Ambil token dari penyimpanan browser (localStorage)
        const token = localStorage.getItem('token_donorku');

        if (token) {
            // Tempelkan token dengan format standar Bearer
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 3. RESPONSE INTERCEPTOR: Menangani respon error secara global (seperti token kadaluarsa)
API.interceptors.response.use(
    (response) => {
        // Jika respon sukses, langsung loloskan datanya
        return response;
    },
    (error) => {
        // Jika server membalas dengan status 401 (Token kadaluarsa / palsu)
        if (error.response && error.response.status === 401) {
            console.warn("Sesi kadaluarsa! Mengarahkan ke halaman login...");
            
            // Hapus token yang rusak dari penyimpanan browser
            localStorage.removeItem('token_donorku');
            localStorage.removeItem('user_donorku');
            
            // Paksa browser pindah ke halaman login utama
            window.location.href = '/login';
        }
        
        return Promise.reject(error);
    }
);

export default API;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah sebuah file komponen React bernama `TombolTesKoneksi.jsx`.
2. Impor berkas konfigurasi `API` dari `src/services/api.js`.
3. Buat sebuah tombol yang ketika diklik akan memicu request GET ke `/uji-koneksi` menggunakan Axios instance `API.get('/uji-koneksi')`.
4. Tampilkan pesan sukses atau pesan error yang dikirimkan oleh server di bawah tombol tersebut secara dinamis.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode komponen solusi yang benar:

```jsx
// src/components/TombolTesKoneksi.jsx
import React, { useState } from 'react';
import API from '../services/api'; // Menggunakan Axios Instance kita

function TombolTesKoneksi() {
    const [pesanServer, setPesanServer] = useState("");
    const [loading, setLoading] = useState(false);

    const lakukanTes = async () => {
        setLoading(true);
        setPesanServer("");
        try {
            // Cukup panggil tanpa perlu repot mengetik header token secara manual!
            const respon = await API.get('/uji-koneksi');
            setPesanServer(respon.data.pesan);
        } catch (error) {
            const pesanError = error.response?.data?.pesan || "Gagal menghubungi server!";
            setPesanServer(`🚨 Terjadi Kesalahan: ${pesanError}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 bg-white rounded-2xl border border-slate-200 max-w-xs space-y-4 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Pengujian API</h4>
            <button
                onClick={lakukanTes}
                disabled={loading}
                className="w-full text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-xl disabled:opacity-50 transition-all"
            >
                {loading ? "Menghubungi..." : "Cek Koneksi Backend"}
            </button>
            {pesanServer && (
                <p className="text-[10px] font-mono bg-slate-50 p-2.5 rounded-lg border border-slate-100 leading-relaxed text-slate-700">
                    {pesanServer}
                </p>
            )}
        </div>
    );
}

export default TombolTesKoneksi;
```
*Mengapa window.location.href digunakan di interceptor?:* Karena berkas `api.js` bukan merupakan komponen React visual melainkan script JavaScript murni, kita tidak bisa menggunakan hook navigasi React Router (`useNavigate`). Menggunakan perintah bawaan browser `window.location.href = '/login'` adalah taktik paling aman untuk memaksa pengalihan rute.
*Apa fungsi timeout: 10000?:* Untuk mencegah aplikasi frontend membeku (blank loading) selamanya jika server backend mati total. Jika dalam waktu 10 detik server tidak merespon, Axios akan mematikan request tersebut dan melempar pesan error waktu habis (Timeout Error).
