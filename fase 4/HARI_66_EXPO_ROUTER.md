# Hari 66: Expo Router - Struktur Rute Berbasis File
## Mengatur Struktur Folder Halaman untuk Navigasi Aplikasi Mobile

Selamat datang di Hari 66! Mulai hari ini kita akan mempelajari navigasi halaman di mobile menggunakan **Expo Router**.

Di web React, kita menggunakan `react-router-dom` dengan susunan rute manual. Di React Native tradisional, kita menggunakan React Navigation yang membutuhkan banyak baris konfigurasi. Expo Router merevolusi hal tersebut dengan membawa sistem **File-Based Routing** (sistem rute berbasis struktur folder) — persis seperti framework Next.js yang sangat disukai developer modern.

---

## 1. Konsep Rute Berbasis Berkas (File-Based Routing)

### 💡 Analogi Dunia Nyata: "Dinding Laci Map Arsip Kantor"
Bayangkan Anda memiliki lemari dokumen besar di kantor PMI.
* Di dalam lemari, terdapat sekat folder gantung berlabel **`app/`**.
  * Di dalam sekat `app/`, Anda menaruh map kertas bernama **`index.js`** $\rightarrow$ Ini adalah lembar pertama yang dibaca saat membuka laci (Halaman Home Beranda).
  * Anda membuat sekat map sub-folder bernama **`event/`**, lalu di dalamnya menyelipkan kertas bernama **`daftar.js`** $\rightarrow$ Ini otomatis menjadi rute halaman `/event/daftar`.
  * Anda tidak perlu menulis buku panduan manual untuk mencatat daftar isi laci. Cukup lihat susunan label folder fisik Anda dari luar.

Di Expo Router, setiap berkas JavaScript yang Anda masukkan ke dalam folder khusus bernama **`app/`** otomatis dideklarasikan menjadi halaman rute aplikasi handphone.

---

## 2. Struktur Folder Expo Router DonorKu

Susunan berkas standar proyek DonorKu mobile:
```
donorku-mobile/
├── app/
│   ├── _layout.js      // Kerangka induk navigasi
│   ├── index.js        // Halaman Beranda utama (http://localhost/)
│   ├── login.js        // Halaman Form Login (/login)
│   └── event/
│       └── [id].js     // Halaman detail event dinamis (/event/12)
```

---

## 3. Studi Kasus PMI: Membuat Layout Induk dan Link Navigasi

Mari kita buat struktur rute Expo Router minimalis untuk berpindah dari halaman Beranda ke halaman Formulir Kuesioner Kelayakan.

### Langkah 1: Buat Berkas Layout Utama (`app/_layout.js`)
Berkas ini bertugas sebagai wadah pembungkus transisi antar halaman (Stack Navigation).

```jsx
// app/_layout.js
import { Stack } from 'expo-router';

export default function LayoutUtama() {
  return (
    // Stack mengatur animasi slide halaman menyamping ala HP native
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#dc2626' }, // Warna merah PMI untuk header atas
        headerTintColor: '#ffffff', // Warna teks judul putih
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      {/* Setel rute index sebagai halaman pertama tanpa judul atas */}
      <Stack.Screen name="index" options={{ title: 'Beranda DonorKu' }} />
      <Stack.Screen name="kuesioner" options={{ title: 'Skrining Kuesioner' }} />
    </Stack>
  );
}
```

### Langkah 2: Buat Halaman Beranda (`app/index.js`)
Gunakan komponen **`<Link>`** untuk memicu perpindahan halaman.

```jsx
// app/index.js
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function Beranda() {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Selamat Datang di DonorKu</Text>
      <Text style={styles.sub}>Aplikasi Kemanusiaan Relawan Donor Darah Lampung.</Text>

      {/* Gunakan Link href untuk berpindah halaman seperti tag <a> di web */}
      <Link href="/kuesioner" style={styles.tombolLink}>
        <Text style={styles.teksTombol}>Mulai Kuesioner Kelayakan</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#ffffff' },
  judul: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  sub: { fontSize: 12, color: '#64748b', textAlign: 'center', marginTop: 8, marginBottom: 32 },
  tombolLink: {
    backgroundColor: '#dc2626',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  teksTombol: { color: '#ffffff', fontWeight: 'bold', fontSize: 13 },
});
```

### Langkah 3: Buat Halaman Kuesioner (`app/kuesioner.js`)

```jsx
// app/kuesioner.js
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Kuesioner() {
  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Lembar Skrining Medis</Text>
      <Text style={styles.sub}>Silakan isi data kesehatan Anda secara lengkap.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  judul: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  sub: { fontSize: 12, color: '#64748b', marginTop: 4 },
});
```

---

## 4. Latihan Soal Mandiri
1. Buatlah file halaman baru di dalam folder `app/` bernama `stok.js`.
2. Halaman ini bertugas menampilkan persediaan darah.
3. Hubungkan halaman `index.js` agar memiliki tombol Link navigasi tambahan menuju rute `/stok`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah isi kode halaman `stok.js` dan tambahan tombol link-nya:

```jsx
// app/stok.js
import React from 'react';
import { View, Text } from 'react-native';

export default function HalamanStok() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Stok Darah UDD</Text>
      <Text style={{ color: '#64748b', marginTop: 4 }}>Semua Golongan Darah Aman.</Text>
    </View>
  );
}
```

```jsx
// Tambahan Link di app/index.js di bawah Link kuesioner
<Link href="/stok" style={[styles.tombolLink, { backgroundColor: '#1e293b', marginTop: 12 }]}>
  <Text style={styles.teksTombol}>Lihat Stok Darah Hari Ini</Text>
</Link>
```
*Mengapa berkas _layout.js sangat penting di Expo Router?:* Berkas layout bertindak sebagai "induk template" (Wrapper). Jika Anda ingin memasang sidebar navigasi, tab navigasi bawah, atau mendeteksi status login user secara global sebelum halaman dibuka, Anda menuliskannya di file `_layout.js` ini agar berlaku di seluruh halaman anak secara otomatis.
*Apa fungsi animasi slide menyamping otomatis pada Stack?:* Sistem operasi iOS dan Android memiliki kebiasaan animasi visual yang berbeda saat membuka layar baru. Expo Router mendeteksi jenis HP pengguna secara native dan otomatis memicu animasi geser kanan (iOS) atau geser atas lembut (Android) agar aplikasi terasa premium seperti aplikasi buatan pabrik besar.
