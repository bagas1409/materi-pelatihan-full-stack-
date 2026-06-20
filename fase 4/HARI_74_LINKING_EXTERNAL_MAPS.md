# Hari 74: Navigasi Peta Eksternal dengan Linking API
## Membuka Aplikasi Google Maps / Apple Maps HP Saat Info Kantor UDD Diketuk

Selamat datang di Hari 74! Hari ini kita akan mempelajari tentang **Linking API** — fitur native yang memungkinkan aplikasi kita berkomunikasi dan membuka aplikasi eksternal lain yang terinstal di HP pengguna (seperti Google Maps, Apple Maps, browser web Safari/Chrome, atau nomor telepon dialer WA).

Kita ingin agar saat relawan mengetuk alamat cabang PMI di aplikasi kita, HP mereka otomatis membuka aplikasi **Google Maps** (Android) atau **Apple Maps** (iOS) untuk memandu perjalanan mereka menggunakan GPS turn-by-turn.

---

## 1. Apa itu Linking API?

### 💡 Analogi Dunia Nyata: "Membisikkan Perintah ke Sistem Operasi HP"
Aplikasi Anda berjalan di dalam lingkungan terisolasi di HP.
*   **Aplikasi DonorKu**: Tidak memiliki fitur GPS panduan navigasi suara jalanan belok kiri-belok kanan seperti Google Maps (karena sangat rumit dibuat dari nol).
*   **Linking API**: Adalah telepon interkom ke sistem operasi Android/iOS. Anda membisikkan pesan: *"Halo Android, tolong panggilkan aplikasi peta resmi yang ada di sistemmu, lalu suruh dia mencari rute berkendara menuju koordinat ini"* menggunakan format alamat **URI Scheme**.
*   Sistem operasi HP mendengar pesan tersebut, lalu langsung meluncurkan aplikasi Google Maps resmi dari latar belakang layar.

---

## 2. Format Skema Alamat Peta (Maps URI Scheme)
Untuk membuka peta eksternal, kita mengirimkan alamat tujuan menggunakan format teks khusus:
*   **Google Maps (Umum/Android)**: `https://www.google.com/maps/search/?api=1&query=latitude,longitude`
*   **Apple Maps (iOS)**: `maps://app?saddr=&daddr=latitude,longitude`

---

## 3. Studi Kasus PMI: Fitur "Navigasi ke Kantor Cabang UDD"

Kita akan menambahkan tombol "Pandu Arah Jalan (Rute)" pada panel bawah peta yang dikembangkan di Hari 72.

### Kode Contoh Lengkap:

```jsx
// src/components/TombolNavigasiPeta.js
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, Linking, Platform, Alert } from 'react-native';
import { Compass } from 'lucide-react-native';

export default function TombolNavigasiPeta({ latitude, longitude, namaLokasi }) {
  
  const bukaPetaPanduanNavigasi = async () => {
    // 1. Tentukan format URI Scheme sesuai sistem operasi HP
    const urlGoogle = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    const urlApple = `maps://app?saddr=&daddr=${latitude},${longitude}`;

    // Cocokkan OS perangkat (Android vs iOS)
    const skemaMapsDihubungi = Platform.OS === 'ios' ? urlApple : urlGoogle;

    try {
      // 2. Periksa apakah HP mendukung pembukaan URL skema tersebut
      const bisaDibuka = await Linking.canOpenURL(skemaMapsDihubungi);

      if (bisaDibuka) {
        // 3. Luncurkan aplikasi peta resmi HP
        await Linking.openURL(skemaMapsDihubungi);
      } else {
        // Jika gagal (jarang terjadi, kecuali HP tidak ada aplikasi peta)
        // Alternatif: Buka lewat browser web biasa
        await Linking.openURL(urlGoogle);
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Gagal Membuka Peta", "Aplikasi navigasi eksternal tidak dapat dihubungi saat ini.");
    }
  };

  return (
    <TouchableOpacity 
      style={styles.tombolRute}
      onPress={bukaPetaPanduanNavigasi}
    >
      <Compass color="#ffffff" size={16} />
      <Text style={styles.teksTombol}>Petunjuk Arah (Navigasi GPS)</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tombolRute: {
    backgroundColor: '#dc2626', // Warna merah PMI
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    gap: 8,
    marginTop: 10,
  },
  teksTombol: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
```

---

## 4. Latihan Soal Mandiri
1. Analisis penggunaan modul `Platform.OS` pada kode di atas.
2. Buatlah tombol tambahan sederhana bernama **`Hubungi Telepon UDD`**.
3. Ketika tombol tersebut diklik, gunakan `Linking.openURL` untuk membuka dialer aplikasi telepon HP secara langsung berisi nomor kantor PMI Lampung: **`"tel:0721256256"`**.
4. *Petunjuk*: Gunakan format uri `"tel:[nomor_telepon]"`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode tombol telepon solusi yang benar:

```jsx
// src/components/TombolTeleponUDD.js
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, Linking, Alert } from 'react-native';
import { Phone } from 'lucide-react-native';

export default function TombolTeleponUDD() {
  const hubungiNomorPMI = async () => {
    const uriTelepon = 'tel:0721256256';
    try {
      const bisaCall = await Linking.canOpenURL(uriTelepon);
      if (bisaCall) {
        await Linking.openURL(uriTelepon);
      } else {
        Alert.alert("Error", "HP Anda tidak mendukung fitur panggilan telepon langsung.");
      }
    } catch (err) {
      Alert.alert("Gagal", "Tidak dapat membuka dialer HP.");
    }
  };

  return (
    <TouchableOpacity style={styles.btn} onPress={hubungiNomorPMI}>
      <Phone color="#1e293b" size={14} />
      <Text style={styles.txt}>Call Center UDD: (0721) 256256</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 10,
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    marginTop: 8
  },
  txt: { fontSize: 11, fontWeight: '700', color: '#334155' }
});
```
*Mengapa Platform.OS sangat penting digunakan di React Native?:* React Native adalah jembatan multiplatform. Namun, ada perbedaan sistem mendasar antara Android dan iOS. Contohnya, skema peta iOS `maps://` tidak akan dikenali oleh ponsel Samsung/Android, dan skema `https://google.com/maps` di iPhone kadang memaksa browser Safari terbuka dibanding aplikasi Apple Maps native. `Platform.OS` membagi logika eksekusi agar aplikasi berjalan mulus di kedua kubu.
*Apakah canOpenURL wajib dijalankan sebelum openURL?:* Ya. Prosedur ini adalah praktik pertahanan kode (Defensive Programming) terbaik. Jika Anda langsung memanggil `openURL` dengan skema yang tidak valid atau tidak didukung hardware (misalnya mencoba membuka tautan panggilan telepon pada perangkat tablet iPad yang tidak memiliki kartu SIM), aplikasi Anda bisa langsung mengalami crash seketika tanpa ampun.
