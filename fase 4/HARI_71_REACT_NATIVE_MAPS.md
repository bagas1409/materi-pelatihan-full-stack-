# Hari 71: Integrasi Peta Native - Setup `react-native-maps`
## Menampilkan Peta Interaktif Google Maps / Apple Maps di Halaman Radar PMI

Selamat datang di Hari 71! Hari ini kita akan mempelajari cara memasang **Peta Interaktif** di aplikasi mobile menggunakan library native **`react-native-maps`**.

Menampilkan lokasi dalam format teks alamat terkadang menyulitkan relawan baru untuk berkendara mencari gedung PMI. Menghadirkan peta visual yang bisa digeser dan dizoom dengan jempol secara langsung di dalam aplikasi HP akan memberikan pengalaman pengguna yang luar biasa.

---

## 1. Mengenal Komponen `<MapView>`

### 💡 Analogi Dunia Nyata: "Membentangkan Lembaran Peta Gulung Besar"
*   **MapView**: Adalah papan kayu bingkai tempat kita menempelkan kertas lembar peta bumi yang besar.
*   **initialRegion**: Adalah perintah koordinat GPS awal untuk memutuskan area kota mana yang pertama kali dibentangkan di atas layar saat web dimuat (misal: koordinat Kota Bandar Lampung).
    *   `latitude`: Garis lintang bumi (koordinat vertikal Utara-Selatan).
    *   `longitude`: Garis bujur bumi (koordinat horizontal Timur-Barat).
    *   `latitudeDelta` & `longitudeDelta`: Tingkat kejauhan zoom kamera. Semakin kecil angkanya (misal `0.01`), kamera akan semakin zoom dekat mendetail ke nama jalan. Semakin besar angkanya (misal `1.0`), kamera akan zoom menjauh menampilkan seluruh provinsi.

---

## 2. Cara Kerja & Instalasi

Peta di iOS akan otomatis merender peta Apple Maps native, sedangkan di Android akan merender Google Maps native secara otomatis.

Ketik perintah instalasi di terminal folder mobile Anda:
```bash
npx expo install react-native-maps
```

---

## 3. Studi Kasus PMI: Membuat Layar Radar Peta Awal

Mari kita rancang rute halaman radar peta yang memposisikan kamera awal di atas kota Bandar Lampung.

### Kode Contoh Lengkap:

```jsx
// app/(tabs)/peta.js
import React from 'react';
import { StyleSheet, View, Text, SafeAreaView } from 'react-native';
import MapView from 'react-native-maps'; // Impor komponen Peta

export default function TabPeta() {
  // Koordinat Pusat Kota Bandar Lampung
  const posisiAwalLampung = {
    latitude: -5.39714,
    longitude: 105.26679,
    latitudeDelta: 0.05, // Tingkat zoom jalanan kota
    longitudeDelta: 0.05,
  };

  return (
    <SafeAreaView style={styles.area}>
      <View style={styles.kontainer}>
        
        {/* PANEL PETUNJUK ATAS */}
        <View style={styles.panelPetunjuk}>
          <Text style={styles.judulPanel}>Radar Lokasi PMI</Text>
          <Text style={styles.subPanel}>Geser dan zoom peta untuk menemukan cabang UDD terdekat.</Text>
        </View>

        {/* MAP VIEW NATIVE */}
        <MapView
          style={styles.petaFisik}
          initialRegion={posisiAwalLampung}
          showsUserLocation={true} // Memunculkan titik biru GPS HP jika izin aktif
          showsCompass={true} // Memunculkan kompas arah mata angin
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  kontainer: {
    flex: 1,
  },
  panelPetunjuk: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    zIndex: 10, // Memastikan panel melayang di atas peta
  },
  judulPanel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subPanel: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 2,
  },
  petaFisik: {
    flex: 1, // Memenuhi seluruh sisa tinggi layar HP di bawah panel petunjuk
    width: '100%',
  },
});
```

---

## 4. Latihan Soal Mandiri
1. Analisis parameter `posisiAwalLampung` di atas.
2. Jika Anda ingin memposisikan peta lebih dekat (zoom in) ke arah jalanan kecil, apakah Anda harus menaikkan nilai `latitudeDelta` (misal menjadi `0.2`) atau menurunkannya (misal menjadi `0.005`)? Jelaskan alasannya.
3. Ubah nilai delta tersebut pada kode latihan Anda dan amati perbedaannya di layar emulator/HP.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban Teoritis:
Untuk memposisikan peta lebih dekat (zoom in), kita harus **menurunkan** nilai `latitudeDelta` dan `longitudeDelta` menjadi angka yang lebih kecil (misal: `0.005`).
*   **Alasan**: Nilai delta mewakili "rentang sudut derajat bumi" yang terlihat di layar. Semakin kecil rentang sudutnya (misal `0.005` derajat), maka area bumi yang digambar di layar akan semakin sempit/kecil, yang mengakibatkan kamera terasa zoom masuk mendetail hingga terlihat gang/nama jalan lokal. Sebaliknya, angka delta besar (misal `1.0` derajat) akan mencakup area bumi yang luas (satu provinsi) sehingga jalan kecil tidak akan kelihatan.
*   **Pengaturan Zoom Terbaik**: Untuk level pencarian kota/kecamatan, rentang delta `0.01` s.d `0.05` adalah angka yang paling ideal dan pas di mata pengguna.
