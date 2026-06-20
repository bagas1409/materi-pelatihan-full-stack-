# Hari 67: Membuat Tab Navigasi Bawah (Bottom Tabs)
## Menyusun Menu Navigasi Beranda, Radar Peta UDD, dan Profil Relawan di HP

Selamat datang di Hari 67! Hari ini kita akan mempelajari cara membuat menu **Bottom Tabs Navigation** (Tab Navigasi Bawah) di handphone menggunakan Expo Router.

Bottom Tabs adalah susunan menu ikonik yang menetap di bagian bawah layar HP (seperti menu beranda, pencarian, dan profil pada aplikasi Instagram atau Gojek). Menu ini mempermudah jempol tangan relawan untuk melompat antar modul utama aplikasi secara cepat.

---

## 1. Konsep Folder Berkelompok (Group Routes)
Di Expo Router, untuk membuat sekelompok halaman yang memiliki kerangka tampilan bawah yang sama (seperti tab bar), kita menggunakan tanda kurung **`(tabs)`** pada penamaan nama foldernya.

Tanda kurung ini memberitahu sistem router untuk **mengabaikan** kata "tabs" dari alamat URL, namun menyatukan semua file di dalamnya ke bawah kerangka layout tab yang sama.

Struktur foldernya:
```
app/
├── (tabs)/
│   ├── _layout.js      // Pengaturan menu tab bar bawah
│   ├── index.js        // Tab Beranda
│   ├── peta.js         // Tab Radar Peta
│   └── profil.js       // Tab Akun Profil
```

---

## 2. Studi Kasus PMI: Bottom Tabs Aplikasi DonorKu Mobile

Mari kita rancang Bottom Tabs premium lengkap dengan ikon vektor dinamis menggunakan Lucide React Native.

### Langkah 1: Buat Layout Tab (`app/(tabs)/_layout.js`)
File ini mendefinisikan nama tab, warna saat aktif, dan ikon yang muncul.

```jsx
// app/(tabs)/_layout.js
import React from 'react';
import { Tabs } from 'expo-router';
import { Heart, Map, User } from 'lucide-react-native'; // Impor ikon mobile

export default function LayoutTabBawah() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#dc2626', // Warna merah PMI saat menu terpilih
        tabBarInactiveTintColor: '#94a3b8', // Warna abu-abu saat menu tidak terpilih
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#f1f5f9',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: 'bold' },
        headerShown: true, // Memunculkan judul bar atas halaman
        headerStyle: { backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
        headerTitleStyle: { fontSize: 15, fontWeight: 'bold', color: '#1e293b' },
      }}
    >
      {/* 1. TAB BERANDA */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Beranda',
          tabBarLabel: 'Beranda',
          // Merender ikon dinamis secara callback
          tabBarIcon: ({ color, size }) => <Heart color={color} size={size} />,
        }}
      />

      {/* 2. TAB RADAR PETA */}
      <Tabs.Screen
        name="peta"
        options={{
          title: 'Radar UDD',
          tabBarLabel: 'Peta',
          tabBarIcon: ({ color, size }) => <Map color={color} size={size} />,
        }}
      />

      {/* 3. TAB AKUN PROFIL */}
      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil Pendonor',
          tabBarLabel: 'Profil',
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
```

### Langkah 2: Buat Halaman Profil (`app/(tabs)/profil.js`)

```jsx
// app/(tabs)/profil.js
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function TabProfil() {
  return (
    <View style={styles.center}>
      <Text style={styles.teks}>Menu Akun Profil Relawan</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ffffff' },
  teks: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
});
```

---

## 3. Latihan Soal Mandiri
1. Tambahkan menu tab baru di bawah bernama **`event.js`** di dalam folder `(tabs)/`.
2. Pasang tab ini di berkas `_layout.js` dengan memanggil ikon `Calendar` (impor dari `lucide-react-native`).
3. Setel judul bar atasnya menjadi *"Agenda Donor Darah"*.

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah modifikasi penambahan rute tab di `app/(tabs)/_layout.js` yang benar:

```jsx
// Sisipkan di bawah Tabs.Screen peta di app/(tabs)/_layout.js
import { Calendar } from 'lucide-react-native'; // Jangan lupa diimpor

<Tabs.Screen
  name="event"
  options={{
    title: 'Agenda Donor',
    tabBarLabel: 'Agenda',
    tabBarIcon: ({ color, size }) => <Calendar color={color} size={size} />,
  }}
/>
```

```jsx
// Buat berkas baru app/(tabs)/event.js
import React from 'react';
import { View, Text } from 'react-native';

export default function TabEvent() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ffffff' }}>
      <Text style={{ fontSize: 14, fontWeight: 'bold' }}>Agenda Donor Darah Keliling</Text>
    </View>
  );
}
```
*Mengapa folder (tabs) dibungkus tanda kurung?:* Jika Anda tidak memakai tanda kurung dan memberi nama folder `tabs/`, rute akses halaman akan menjadi `/tabs/profil` di URL browser/browser emulator. Dengan tanda kurung `(tabs)`, tanda kurung diabaikan sehingga rute aksesnya menjadi bersih: `/profil`. Ini sangat mempercantik susunan navigasi rilis.
*Bagaimana cara menyembunyikan header atas khusus di satu halaman tab saja?:* Cukup tambahkan properti `headerShown: false` di dalam parameter opsi layar target Anda (contoh: `<Tabs.Screen name="index" options={{ headerShown: false }} />`).
