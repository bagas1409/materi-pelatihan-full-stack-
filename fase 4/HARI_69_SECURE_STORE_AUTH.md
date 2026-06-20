# Hari 69: Proteksi Rute Sesi Autentikasi Mobile
## Menyimpan Token Login Secara Terenkripsi di HP Menggunakan expo-secure-store

Selamat datang di Hari 69! Hari ini kita akan mempelajari cara mengamankan sesi login di HP menggunakan **`expo-secure-store`**.

Di web (Hari 57), kita menyimpan token JWT di `localStorage`. Di handphone, menyimpan data sensitif (seperti token JWT login) ke dalam penyimpanan biasa (`AsyncStorage`) sangat **berbahaya**. HP sangat rawan dibobol oleh aplikasi malware lain yang terinstal di ponsel yang sama. Kita harus menggunakan brankas penyimpanan terenkripsi hardware HP yang aman.

---

## 1. Apa itu Expo SecureStore?

### 💡 Analogi Dunia Nyata: "Menyimpan Emas di Laci Meja vs Brankas Besi Kunci Sidik Jari"
*   **AsyncStorage (Laci Meja Plastik)**: Anda menaruh kalung emas login di laci meja belajar kamar Anda. Laci tidak terkunci. Siapapun yang berhasil masuk rumah (aplikasi jahat lain) bisa membuka laci dan mencurinya secara langsung.
*   **SecureStore (Brankas Besi Kunci Sidik Jari)**: Anda memasukkan emas tersebut ke dalam brankas baja yang tertanam di dalam dinding semen rumah. Brankas hanya bisa terbuka jika dipicu oleh chip pengaman biometrik sidik jari atau PIN sandi hardware HP Anda (**Keychain** di iOS atau **KeyStore** di Android). Sangat mustahil dicuri oleh maling luar.

`expo-secure-store` mengakses modul pengaman perangkat keras asli HP untuk mengenkripsi data penting Anda secara otomatis.

---

## 2. Cara Kerja SecureStore
Untuk menyimpan dan membaca data terenkripsi di HP:
*   `SecureStore.setItemAsync('kunci', 'nilai')` $\rightarrow$ Menyimpan data terenkripsi secara asinkron.
*   `SecureStore.getItemAsync('kunci')` $\rightarrow$ Membaca data terenkripsi.
*   `SecureStore.deleteItemAsync('kunci')` $\rightarrow$ Menghapus data dari brankas pengaman.

---

## 3. Studi Kasus PMI: Mengamankan Token Login Relawan

### Langkah 1: Instalasi Paket Secure Store
Ketik di terminal proyek mobile Anda:
```bash
npx expo install expo-secure-store
```

### Langkah 2: Kode Contoh Implementasi Sesi Login Aman

```javascript
// src/services/authStorage.js
import * as SecureStore from 'expo-secure-store';

const KUNCI_TOKEN = 'token_auth_donorku';
const KUNCI_USER = 'user_profil_donorku';

// 1. Menyimpan Sesi Terenkripsi
export const simpanSesiMobile = async (token, objekUser) => {
    try {
        // Simpan token JWT ke brankas hardware HP
        await SecureStore.setItemAsync(KUNCI_TOKEN, token);
        
        // Simpan data profil (diubah dulu ke string JSON)
        await SecureStore.setItemAsync(KUNCI_USER, JSON.stringify(objekUser));
        
        console.log("SecureStore: Sesi berhasil diamankan di hardware HP.");
    } catch (err) {
        console.error("Gagal mengamankan sesi:", err);
    }
};

// 2. Membaca Sesi Terenkripsi
export const bacaSesiMobile = async () => {
    try {
        const token = await SecureStore.getItemAsync(KUNCI_TOKEN);
        const userTeks = await SecureStore.getItemAsync(KUNCI_USER);
        
        return {
            token: token,
            user: userTeks ? JSON.parse(userTeks) : null
        };
    } catch (err) {
        console.error("Gagal membaca brankas:", err);
        return { token: null, user: null };
    }
};

// 3. Menghapus Sesi (Logout)
export const hapusSesiMobile = async () => {
    try {
        await SecureStore.deleteItemAsync(KUNCI_TOKEN);
        await SecureStore.deleteItemAsync(KUNCI_USER);
        console.log("SecureStore: Sesi dihapus bersih dari HP.");
    } catch (err) {
        console.error("Gagal menghapus brankas:", err);
    }
};
```

---

## 4. Latihan Soal Mandiri
1. Buatlah sebuah fungsi pengujian sederhana bernama `tesBrankasSesi` di layar utama Anda.
2. Simpan token percobaan `"JWT-MOBILE-9988"` menggunakan `simpanSesiMobile`.
3. Panggil kembali token tersebut menggunakan `bacaSesiMobile` dan cetak hasilnya menggunakan `console.log()` untuk membuktikan bahwa data tersimpan dengan sempurna di HP.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode script pengujian solusi yang benar:

```javascript
// Pengujian di App.js atau app/index.js
import { useEffect } from 'react';
import { simpanSesiMobile, bacaSesiMobile } from '../services/authStorage';

export default function HalamanUjiCoba() {
  
  useEffect(() => {
    const ujiCobaFisikBrankas = async () => {
      console.log("1. Menyimpan token uji coba...");
      await simpanSesiMobile("JWT-MOBILE-9988", { nama: "Budi Pendonor", role: "VOLUNTEER" });
      
      console.log("2. Membaca token dari brankas hardware...");
      const hasilSesi = await bacaSesiMobile();
      
      console.log("Hasil Token Terbaca:", hasilSesi.token);
      console.log("Hasil User Terbaca:", hasilSesi.user.nama);
    };

    ujiCobaFisikBrankas();
  }, []);

  return null; // Tidak merender visual apapun untuk pengujian log
}
```
*Mengapa SecureStore membutuhkan awalan kata Async pada fungsinya?:* Karena proses membaca dan menulis data ke chip hardware enkripsi memori HP membutuhkan waktu mikro-detik. Agar aplikasi HP tidak macet mematung saat proses enkripsi berlangsung, React Native memaksa fungsi tersebut berjalan di belakang layar secara asinkron (`Promise`). Kita wajib menyisipkan kata kunci `await` saat memanggilnya.
*Apakah data SecureStore hilang jika aplikasi diuninstall?:* Ya. Sistem operasi iOS maupun Android akan otomatis menghapus seluruh isi kunci enkripsi yang terikat pada Bundle ID aplikasi tersebut sesaat setelah aplikasi dicopot (uninstall) dari handphone demi menjaga privasi pengguna.
