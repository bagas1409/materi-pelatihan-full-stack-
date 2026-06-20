# Hari 61: Pengenalan React Native & Setup Expo CLI
## Menginisialisasi Proyek Mobile DonorKu untuk Android & iOS

Selamat datang di Hari 61! Hari ini kita memasuki **Fase 4 (Mobile App dengan React Native & Expo - Hari 61 s.d 80)**. 

Di fase ini, kita akan merakit aplikasi mobile **DonorKu** yang akan diinstal langsung di HP Android maupun iOS milik relawan. Aplikasi ini memungkinkan relawan melihat stok darah secara dinamis, melihat peta lokasi UDD terdekat via GPS, dan mengunduh kartu digital mereka.

---

## 1. Apa itu React Native & Expo?

### 💡 Analogi Dunia Nyata: "Mesin Cetak Piring Plastik vs Piring Kaca"
*   **Aplikasi Web (React)**: Seperti membuat piring kertas sekali pakai yang berjalan di dalam wadah browser internet.
*   **Aplikasi Native (Swift/Kotlin)**: Seperti membuat piring kaca berat menggunakan bahan khusus yang hanya cocok di satu jenis lemari (iOS saja atau Android saja). Anda harus menulis kode dua kali dalam bahasa yang berbeda.
*   **React Native**: Adalah cetakan piring silikon serbaguna. Anda menulis kode dalam bahasa **JavaScript/React**, tetapi saat dicetak, ia otomatis diubah oleh mesin robot menjadi komponen kaca asli Android (Kotlin) maupun iOS (Swift) di bawah layar.
*   **Expo**: Adalah "asisten pengembang instan" yang membungkus React Native dengan pustaka siap pakai (sensor kamera, GPS, notifikasi) sehingga kita tidak perlu membuka aplikasi Xcode atau Android Studio yang sangat berat.

---

## 2. Struktur Komponen Dasar React Native
Di web, kita menggunakan tag HTML seperti `<div>`, `<p>`, dan `<span>`. Di React Native, kita tidak menggunakan HTML sama sekali karena HP tidak mengenal dokumen web. Kita menggunakan komponen native:
*   **`<View>`**: Setara dengan `<div>` (kotak pembungkus).
*   **`<Text>`**: Setara dengan `<p>` atau `<span>` (semua teks wajib dibungkus tag ini!).
*   **`<TouchableOpacity>`**: Setara dengan `<button>` yang membal/meredup lembut saat diketuk jari.

---

## 3. Studi Kasus PMI: Menginisialisasi Aplikasi Mobile DonorKu

Kita akan belajar cara membuat proyek Expo baru dan memahami struktur dasar kodenya.

### Langkah 1: Membuat Proyek Baru via Terminal
Ketik perintah berikut di terminal folder pelatihan Anda:
```bash
npx create-expo-app@latest donorku-mobile --template blank
```

### Langkah 2: Berkas Tampilan Pertama (`App.js`)
Ganti isi file `App.js` di dalam folder mobile Anda dengan kode dasar berikut:

```jsx
// App.js
import React from 'react';
import { StyleSheet, Text, View, StatusBar } from 'react-native';

export default function App() {
  return (
    // View bertindak sebagai kotak pembungkus layar utama
    <View style={styles.kontainerUtama}>
      {/* StatusBar mengatur bar baterai dan jam di bagian atas HP */}
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.kartuDarah}>
        <Text style={styles.labelPMI}>PMI LAMPUNG</Text>
        <Text style={styles.judulAplikasi}>DonorKu Mobile</Text>
        <Text style={styles.deskripsi}>
          Satu kantong darah Anda dapat menyelamatkan hingga tiga nyawa manusia.
        </Text>
      </View>
    </View>
  );
}

// StyleSheet adalah CSS versi React Native
const styles = StyleSheet.create({
  kontainerUtama: {
    flex: 1, // Memenuhi seluruh tinggi layar HP
    backgroundColor: '#f8fafc', // Warna latar abu-abu terang
    alignItems: 'center', // Meratakan konten di tengah secara horizontal
    justifyContent: 'center', // Meratakan konten di tengah secara vertikal
  },
  kartuDarah: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    width: '85%',
    shadowColor: '#000', // Bayangan halus khusus HP
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2, // Bayangan khusus untuk Android
  },
  labelPMI: {
    fontSize: 10,
    fontWeight: '900',
    color: '#dc2626', // Warna merah PMI
    letterSpacing: 2,
    marginBottom: 4,
  },
  judulAplikasi: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  deskripsi: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 18,
  },
});
```

### Cara Menjalankan Aplikasi di HP Anda:
1.  Download aplikasi **Expo Go** gratis di Google Play Store (Android) atau App Store (iOS).
2.  Ketik perintah ini di terminal komputer Anda:
    ```bash
    npx expo start
    ```
3.  Terminal akan memunculkan kode **QR Code** besar.
4.  Buka kamera HP Anda (iOS) atau aplikasi Expo Go (Android), lalu scan QR Code tersebut.
5.  Aplikasi `App.js` Anda akan langsung terpasang dan muncul secara ajaib di layar HP Anda!

---

## 4. Latihan Soal Mandiri
1. Modifikasi berkas `App.js` di atas.
2. Tambahkan komponen `<Text>` baru di dalam `<View style={styles.kartuDarah}>` yang bertuliskan: *"Versi Aplikasi: 1.0.0"*.
3. Setel style teks tersebut agar tampil dengan huruf miring (italic), ukuran huruf `10`, dan warna abu-abu redup (`#94a3b8`).

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode modifikasi bagian dalam `kartuDarah` yang benar:

```jsx
// Bagian dalam kartuDarah di App.js
<View style={styles.kartuDarah}>
  <Text style={styles.labelPMI}>PMI LAMPUNG</Text>
  <Text style={styles.judulAplikasi}>DonorKu Mobile</Text>
  <Text style={styles.deskripsi}>
    Satu kantong darah Anda dapat menyelamatkan hingga tiga nyawa manusia.
  </Text>
  {/* Komponen baru latihan */}
  <Text style={styles.versiTeks}>Versi Aplikasi: 1.0.0</Text>
</View>
```

```javascript
// Tambahan di dalam StyleSheet.create
versiTeks: {
  fontSize: 10,
  fontStyle: 'italic',
  color: '#94a3b8',
  marginTop: 12, // Memberi jarak dari teks deskripsi di atasnya
  textAlign: 'right', // Meratakan teks ke arah kanan kartu
}
```
*Mengapa StyleSheet di React Native tidak mengenal satuan px?:* Ukuran angka di React Native (misal `fontSize: 10` atau `padding: 24`) tidak menggunakan satuan piksel (`px`), melainkan **Density-Independent Pixels (dp/pt)**. Hal ini dilakukan agar ukuran tampilan visual aplikasi otomatis menyesuaikan kerapatan piksel layar HP yang berbeda-beda secara proporsional.
*Apa fungsi property elevation di Android?:* Sistem operasi Android tidak mendukung rendering bayangan tingkat lanjut menggunakan properti `shadowOpacity`. Android membutuhkan properti `elevation` (angka 1 sampai 24) yang mendikte ketinggian kartu di atas permukaan layar untuk menggambarkan tingkat kedalaman bayangan secara native.
