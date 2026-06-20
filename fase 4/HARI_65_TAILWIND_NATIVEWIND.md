# Hari 65: Integrasi Styling Tailwind di Mobile (NativeWind)
## Mendesain Card Event Donor Darah Keliling PMI Menggunakan Utility Class Tailwind

Selamat datang di Hari 65! Hari ini kita akan mempelajari cara menggunakan utility classes **Tailwind CSS** di dalam aplikasi mobile React Native menggunakan pustaka bernama **NativeWind**.

Menulis `StyleSheet.create` yang panjang untuk puluhan komponen sangat melelahkan dan membuat berkas kode menjadi bengkak. Dengan NativeWind, kita bisa menggunakan kelas-kelas Tailwind yang sudah kita kuasai di web (seperti `bg-red-500`, `rounded-2xl`, `p-4`) langsung ke dalam properti **`className`** komponen HP kita!

---

## 1. Apa itu NativeWind?

### 💡 Analogi Dunia Nyata: "Menerjemahkan Kamus Bahasa Tailwind ke Bahasa HP"
*   **Tailwind CSS**: Adalah bahasa standar internasional untuk mendesain halaman web yang sangat cepat ditulis.
*   **React Native**: Adalah anak kecil yang hanya paham bahasa `StyleSheet` HP (`{ backgroundColor: '#ef4444' }`).
*   **NativeWind**: Adalah alat penerjemah instan di kepala sang anak. Ketika Anda berteriak: *"className='bg-red-500 rounded-lg'"*, NativeWind langsung membisikkan instruksi ke telinga sang anak: *"Artinya ubah latar menjadi merah muda nomor 500 dan beri lengkungan sudut 8 pt"*.

Kita mendapat kemudahan menulis ala Tailwind web dengan hasil rendering murni 100% cepat ala StyleSheet HP.

---

## 2. Langkah Setup Awal NativeWind (Secara Konseptual)

Untuk mengaktifkan NativeWind di proyek Expo, biasanya kita menginstal paket berikut:
```bash
npm install nativewind
npm install tailwindcss@3.3.2 --save-dev
```
Kemudian membuat berkas `tailwind.config.js` untuk mendata folder mana saja yang menggunakan class styling:
```javascript
// tailwind.config.js
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

---

## 3. Studi Kasus PMI: Mendesain Kartu Pengumuman Donor Keliling

Mari kita buat sebuah komponen kartu event donor keliling PMI yang cantik dan premium menggunakan utility class Tailwind.

### Kode Contoh Lengkap:

```jsx
// src/components/KartuEventTailwind.js
import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { Calendar, MapPin, Users } from 'lucide-react-native'; // Ikon khusus versi mobile

export default function KartuEventTailwind() {
  return (
    // Menggunakan properti className layaknya di web!
    <View className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm m-4 space-y-4">
      
      {/* HEADER KARTU */}
      <View className="flex-row justify-between items-center">
        <View className="bg-red-50 px-2.5 py-1 rounded-lg border border-red-100">
          <Text className="text-[9px] font-black text-red-600 tracking-wider">EVENT TERDEKAT</Text>
        </View>
        <Text className="text-[10px] font-mono text-slate-400 font-bold">ID: EVT-990</Text>
      </View>

      {/* JUDUL DAN DESKRIPSI */}
      <View className="space-y-1">
        <Text className="text-base font-black text-slate-800">Donor Darah Massal Hari Bhayangkara</Text>
        <Text className="text-xs text-slate-500 leading-relaxed">
          Kerja sama UDD PMI Lampung dan Polda Lampung. Disediakan suvenir paket sembako menarik bagi 100 pendaftar pertama.
        </Text>
      </View>

      {/* DETAIL INFO (ROW METADATA) */}
      <View className="flex-row flex-wrap gap-4 border-t border-b border-slate-50 py-3 my-2 text-xs">
        
        {/* Detail Tanggal */}
        <View className="flex-row items-center gap-1.5">
          <Calendar className="w-4 h-4 text-slate-400" />
          <Text className="text-slate-600 font-medium">25 Juni 2026</Text>
        </View>

        {/* Detail Lokasi */}
        <View className="flex-row items-center gap-1.5">
          <MapPin className="w-4 h-4 text-red-500" />
          <Text className="text-slate-600 font-medium">Aula Polda Lampung</Text>
        </View>

      </View>

      {/* TOMBOL AKSI */}
      <TouchableOpacity 
        className="w-full bg-slate-900 active:bg-slate-800 py-3.5 rounded-2xl items-center justify-center"
      >
        <Text className="text-white text-xs font-bold">Daftar Antrean Sekarang</Text>
      </TouchableOpacity>

    </View>
  );
}
```

---

## 4. Latihan Soal Mandiri
1. Buatlah sebuah komponen kartu profil pendonor mini bernama `KartuProfilTailwind.jsx` menggunakan `className`.
2. Gunakan warna latar belakang abu-abu gelap premium (`bg-slate-900`), sudut membulat lebar (`rounded-3xl`), dan padding dalam (`p-6`).
3. Tampilkan teks nama relawan berwarna putih besar, lencana golongan darah "AB" merah bulat di sudut kanan atas, dan total donasi di bagian bawah.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode komponen profil solusi yang benar:

```jsx
// src/components/KartuProfilTailwind.jsx
import React from 'react';
import { Text, View } from 'react-native';

export default function KartuProfilTailwind() {
  return (
    <View className="bg-slate-900 rounded-3xl p-6 m-4 relative overflow-hidden">
      
      {/* Lencana Gol Darah Bulat Posisi Pojok Kanan Atas */}
      <View className="absolute top-5 right-5 bg-red-600 w-10 h-10 rounded-full items-center justify-center border-2 border-slate-800">
        <Text className="text-white font-black text-sm">AB</Text>
      </View>

      {/* Info Profil */}
      <View className="space-y-1 mt-2">
        <Text className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PENDONOR AKTIF</Text>
        <Text className="text-lg font-black text-white">Siti Nurhaliza</Text>
      </View>

      {/* Info Sumbangsih */}
      <View className="flex-row justify-between items-center border-t border-slate-800 pt-4 mt-6">
        <Text className="text-xs text-slate-400 font-medium">Sumbangsih Darah</Text>
        <Text className="text-sm font-black text-red-500">14 Kali Donor</Text>
      </View>

    </View>
  );
}
```
*Mengapa relative dan absolute class Tailwind bekerja di HP?:* NativeWind merubah kelas `absolute`, `top-5`, `right-5` milik Tailwind menjadi properti StyleSheet native: `{ position: 'absolute', top: 20, right: 20 }`. Konsep pemosisian koordinat ini didukung penuh oleh mesin rendering React Native di Android maupun iOS.
*Peringatan Kritis NativeWind:* Tidak semua properti CSS web didukung oleh HP. Contohnya, Anda tidak bisa menggunakan efek filter blur (`backdrop-blur`) atau manipulasi pseudo-class kompleks (seperti `hover:`, `focus-within:`, atau `nth-child`) karena layar sentuh ponsel tidak mengenal kursor melayang (hover). Gunakan kelas basic layout, warna, border, dan typography saja.
