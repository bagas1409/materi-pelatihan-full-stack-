# Hari 25: React Context API - Global State
## Studi Kasus: Menyimpan Status Tema (Dark/Light Mode) Seluruh Halaman Admin

Selamat datang di Hari 25! Hari ini kita akan mempelajari cara memecahkan masalah *Props Drilling* yang kita bahas kemarin dengan menggunakan **Context API**. Ini adalah fitur bawaan React untuk membuat **Global State (Penyimpanan Pusat)** yang bisa diakses langsung oleh komponen manapun tanpa perlu menyalurkan props lewat rantai keturunan komponen.

---

## 1. Apa itu Context API?
Bayangkan di markas PMI ada **Jaringan Wi-Fi**. 
* Tanpa Wi-Fi (Props Drilling): Jika Anda ingin mengirim pesan dari lantai 3 ke lantai 1, Anda harus meminta tolong orang di lantai 2 untuk meneruskannya secara estafet.
* Dengan Wi-Fi (Context API): Anda cukup memancarkan sinyal dari router pusat. Siapapun di lantai manapun yang terhubung ke nama Wi-Fi tersebut bisa langsung mengakses data secara instan!

---

## 2. Tiga Langkah Membuat Context
1. **`createContext`**: Membuat stasiun pemancar sinyal (Wi-Fi router).
2. **`Provider`**: Membungkus komponen induk agar memancarkan data ke semua komponen di bawahnya.
3. **`useContext`**: Menangkap sinyal Wi-Fi di dalam komponen anak yang membutuhkan data.

---

## 3. Studi Kasus PMI: Fitur Switch Tema Gelap/Terang (Theme Mode)
Biasanya petugas malam PMI lebih nyaman bekerja dengan tampilan **Dark Mode** agar mata tidak cepat lelah, sedangkan petugas siang menggunakan **Light Mode**. Kita akan membuat tombol ubah tema global.

### Kode Contoh:
```jsx
// src/context/ThemeContext.jsx
import { createContext, useState, useContext } from 'react';

// 1. Buat Router Context
const ThemeContext = createContext();

// 2. Buat Provider pembungkus
export function ThemeProvider({ children }) {
    const [apakahDarkMode, setApakahDarkMode] = useState(false);

    const toggleTema = () => {
        setApakahDarkMode(!apakahDarkMode);
    };

    return (
        // Memancarkan state dan fungsi ke seluruh komponen anak
        <ThemeContext.Provider value={{ apakahDarkMode, toggleTema }}>
            {children}
        </ThemeContext.Provider>
    );
}

// 3. Custom Hook pembaca agar kode pemakaian lebih rapi
export function useTema() {
    return useContext(ThemeContext);
}
```

### Cara Membungkus Aplikasi Utama (`App.jsx`):
```jsx
// src/App.jsx
import { ThemeProvider } from './context/ThemeContext';
import HalamanDashboard from './components/HalamanDashboard';

function App() {
    return (
        <ThemeProvider>
            <HalamanDashboard />
        </ThemeProvider>
    );
}

export default App;
```

### Cara Menggunakan Data di Komponen Anak yang Jauh (`HalamanDashboard.jsx`):
```jsx
// src/components/HalamanDashboard.jsx
import { useTema } from '../context/ThemeContext';

function HalamanDashboard() {
    // Panggil langsung data pemancar Wi-Fi tanpa perantara props!
    const { apakahDarkMode, toggleTema } = useTema();

    return (
        <div className={`p-8 min-h-screen transition-colors duration-300 ${
            apakahDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-gray-800'
        }`}>
            <div className="max-w-md mx-auto bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                <h2 className="text-lg font-bold mb-4">Dashboard Admin PMI</h2>
                <p className="text-xs text-gray-500 mb-6">
                    Mode saat ini: <span className="font-bold">{apakahDarkMode ? "DARK MODE" : "LIGHT MODE"}</span>
                </p>

                <button
                    onClick={toggleTema}
                    className="bg-slate-100 hover:bg-slate-200 text-gray-700 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600 font-bold py-2.5 px-4 rounded-xl text-xs w-full transition-colors"
                >
                    🔄 Ganti Tema Tampilan
                </button>
            </div>
        </div>
    );
}

export default HalamanDashboard;
```

---

## 4. Latihan Soal
1. Buatlah Context baru bernama `UserContext` di dalam folder `src/context/UserContext.jsx`.
2. Di dalam Provider-nya, buat state bernama `namaUserLogin` dengan nilai awal `"Petugas PMI Lampung"`.
3. Sediakan fungsi `ubahNamaUser` untuk mengganti nama user login tersebut.
4. Buat komponen profil kecil di dashboard yang menampilkan nama user yang sedang login dan tombol "Ganti Pengguna" untuk merubah nama tersebut ke nama lain. 

---

## 5. Kunci Jawaban Soal
```jsx
// src/context/UserContext.jsx
import { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
    const [namaUserLogin, setNamaUserLogin] = useState("Petugas PMI Lampung");

    const ubahNamaUser = (namaBaru) => {
        setNamaUserLogin(namaBaru);
    };

    return (
        <UserContext.Provider value={{ namaUserLogin, ubahNamaUser }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    return useContext(UserContext);
}
```

```jsx
// Pemakaian di Komponen Profile / Header
import { useUser } from '../context/UserContext';

function HeaderProfile() {
    const { namaUserLogin, ubahNamaUser } = useUser();

    return (
        <div className="bg-white border border-slate-100 rounded-xl p-4 max-w-xs shadow-sm">
            <p className="text-xs text-gray-400 font-bold uppercase">Sesi Pengguna</p>
            <p className="text-sm font-semibold text-gray-800 mt-1 mb-4">{namaUserLogin}</p>
            <button
                onClick={() => ubahNamaUser("Admin Utama Pringsewu")}
                className="w-full bg-red-50 text-red-600 hover:bg-red-100 font-bold text-xs py-2 rounded-lg transition-colors"
            >
                🔑 Alihkan Akun
            </button>
        </div>
    );
}
```
