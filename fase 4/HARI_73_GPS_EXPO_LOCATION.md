# Hari 73: Integrasi GPS Device & Izin Sensor Lokasi
## Mendeteksi Koordinat Latitude/Longitude HP Pengguna Saat Ini Menggunakan `expo-location`

Selamat datang di Hari 73! Hari ini kita akan mempelajari cara menggunakan sensor **GPS Perangkat** untuk mendeteksi di mana posisi pengguna saat ini secara real-time menggunakan pustaka **`expo-location`**.

Di handphone, sistem operasi (Android/iOS) sangat menjaga ketat privasi data lokasi pengguna. Kita dilarang keras menarik koordinat GPS tanpa memunculkan kotak dialog permohonan izin (Permission Dialog) ke layar HP terlebih dahulu. Kita akan belajar cara meminta izin sensor dan merekam data koordinat tersebut.

---

## 1. Alur Meminta Izin Sensor HP

### 💡 Analogi Dunia Nyata: "Mengetuk Pintu Pagar Rumah Orang"
Bayangkan Anda adalah kurir pengantar formulir donor PMI.
1. **Ketuk Pintu (requestForegroundPermissionsAsync)**: Anda mengetuk pintu rumah pengguna dan bertanya: *"Bolehkah saya tahu alamat rumah Anda untuk pencatatan koordinat?"*
2. **Respon Tuan Rumah (Status Izin)**:
   * **Diizinkan (Granted)**: Tuan rumah membukakan pagar dan memberikan koordinat GPS presisi. (**`status === 'granted'`**).
   * **Ditolak (Denied)**: Pintu ditutup rapat. Anda tidak boleh memaksa masuk, dan aplikasi harus berjalan dalam mode manual (pengguna mengetik kota sendiri).
3. **Membaca Kompas GPS (getCurrentPositionAsync)**: Setelah diizinkan, Anda membuka alat GPS tracker Anda untuk mendeteksi koordinat lintang dan bujur tempat Anda berdiri saat itu.

---

## 2. Pemasangan Pustaka Expo Location
Ketik di terminal proyek mobile Anda:
```bash
npx expo install expo-location
```

---

## 3. Studi Kasus PMI: Radar Pencari Koordinat Relawan

Kita akan membuat komponen tombol "Dapatkan Lokasi Saya" yang akan mendeteksi GPS dan memfokuskan kamera peta di atas kepala relawan.

### Kode Contoh Lengkap:

```jsx
// app/(tabs)/peta.js (Diperbarui dengan Sensor GPS)
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location'; // Impor sensor lokasi

export default function TabPetaGPS() {
  const [koordinatUser, setKoordinatUser] = useState(null);
  const [loadingGPS, setLoadingGPS] = useState(false);
  const [regionPeta, setRegionPeta] = useState({
    latitude: -5.39714,
    longitude: 105.26679,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  const dapatkanLokasiAktifHP = async () => {
    setLoadingGPS(true);
    try {
      // 1. Minta izin akses lokasi ke sistem operasi HP
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      // Jika user memencet tombol "TOLAK" di HP
      if (status !== 'granted') {
        Alert.alert("Izin Ditolak", "Aplikasi butuh izin GPS untuk menandai posisi Anda di peta!");
        setLoadingGPS(false);
        return;
      }

      // 2. Ambil data koordinat GPS ter-update dari satelit chip HP
      const posisiGps = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced // Akurasi seimbang (hemat baterai HP)
      });

      const { latitude, longitude } = posisiGps.coords;
      
      // 3. Simpan koordinat ke state untuk marker
      setKoordinatUser({ latitude, longitude });

      // 4. Geser kamera MapView ke titik GPS user
      setRegionPeta({
        latitude,
        longitude,
        latitudeDelta: 0.01, // Zoom lebih dekat agar jalan terlihat
        longitudeDelta: 0.01
      });

      Alert.alert("Lokasi Ditemukan", `Koordinat Anda: \nLat: ${latitude.toFixed(5)} \nLng: ${longitude.toFixed(5)}`);

    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Gagal membaca GPS HP. Pastikan GPS/Location di HP Anda sudah aktif.");
    } finally {
      setLoadingGPS(false);
    }
  };

  return (
    <View style={styles.kontainer}>
      
      {/* TOMBOL TRACKING MELAYANG (FLOATING BUTTON) */}
      <TouchableOpacity 
        style={styles.tombolGps}
        onPress={dapatkanLokasiAktifHP}
        disabled={loadingGPS}
      >
        {loadingGPS ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text style={styles.teksTombol}>📍 Cari Posisi Saya</Text>
        )}
      </TouchableOpacity>

      {/* MAP VIEW */}
      <MapView
        style={styles.peta}
        region={regionPeta} // Mengikuti pergeseran region peta secara dinamis
        onRegionChangeComplete={(r) => setRegionPeta(r)}
      >
        {/* Gambar marker biru khusus di atas kepala user jika koordinat ketemu */}
        {koordinatUser && (
          <Marker
            coordinate={koordinatUser}
            title="Lokasi Anda"
            description="Anda berdiri di sini saat ini."
            pinColor="#3b82f6" // Warna biru penanda user
          />
        )}
      </MapView>

    </View>
  );
}

const styles = StyleSheet.create({
  kontainer: { flex: 1 },
  peta: { flex: 1, width: '100%' },
  tombolGps: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    zIndex: 99,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  teksTombol: { color: '#ffffff', fontSize: 11, fontWeight: 'bold' }
});
```

---

## 4. Latihan Soal Mandiri
1. Analisis parameter `accuracy` di dalam fungsi `Location.getCurrentPositionAsync` di atas.
2. Expo menyediakan tingkat akurasi lain seperti `Location.Accuracy.Highest`.
3. Jelaskan dampak bagi daya tahan baterai HP dan waktu tunggu (loading) jika kita mengubah akurasi sensor GPS ke tingkat `Highest`.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban Analitis:
Mengubah tingkat akurasi GPS ke tingkat **`Location.Accuracy.Highest`** memiliki dampak berikut:
1.  **Konsumsi Baterai Tinggi**: Chip sensor GPS internal HP dipaksa memancarkan daya pemancar satelit ke tingkat maksimal, melakukan polling koordinat berulang secara agresif. Ini akan membuat baterai ponsel pengguna cepat panas dan terkuras drastis dalam beberapa menit.
2.  **Waktu Tunggu Lebih Lama (Delay)**: Chip GPS membutuhkan waktu lebih lama untuk mengunci dan mengukur sinyal dari minimal 4 satelit di langit secara bersamaan untuk memastikan presisi tinggi (hingga selisih jarak di bawah 1 meter). Akibatnya, `ActivityIndicator` (loading) di tombol akan berputar lebih lama sebelum koordinat berhasil ditangkap.
3.  **Rekomendasi Medis/Logistik**: Untuk aplikasi non-navigasi turn-by-turn (seperti radar PMI Lampung yang hanya membutuhkan info kota/wilayah terdekat), tingkat akurasi **`Balanced`** atau **`High`** sudah sangat cukup dan hemat daya baterai.
