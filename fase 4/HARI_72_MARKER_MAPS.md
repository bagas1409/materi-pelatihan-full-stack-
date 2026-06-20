# Hari 72: Merender Marker Dinamis di Atas Peta
## Menandai Lokasi Koordinat Kantor-Kantor Cabang UDD PMI di Lampung

Selamat datang di Hari 72! Hari ini kita akan mempelajari cara menancapkan **Marker (Jarum Penanda Lokasi)** di atas peta interaktif menggunakan komponen **`<Marker>`** bawaan `react-native-maps`.

Tujuan kita adalah menampilkan titik-titik lokasi kantor cabang UDD PMI Lampung secara dinamis, sehingga pengguna tahu persis di mana saja mereka bisa melakukan donor darah terdekat.

---

## 1. Mengenal Komponen `<Marker>`

### 💡 Analogi Dunia Nyata: "Jarum Sterofoam Berbendera Merah"
Bayangkan Anda memiliki lembaran peta kertas fisik yang ditempel di dinding papan gabus styrofoam.
*   **MapView**: Adalah peta kertas besarnya.
*   **Marker**: Adalah **jarum pentul pin** berwarna merah yang Anda tancapkan ke koordinat tertentu di atas kertas.
*   **Callout**: Adalah **kertas label bendera kecil** yang ditempelkan di ujung kepala jarum. Label bendera tersebut baru akan muncul (pop-up) ketika jarum diketuk oleh jari Anda, berisi informasi tulisan *"UDD PMI Lampung - Stok Darah A: 12 Kantong"*.

---

## 2. Studi Kasus PMI: Menampilkan Cabang UDD Lampung

Kita akan merender 3 marker cabang PMI Lampung (Bandar Lampung, Metro, dan Pringsewu) secara dinamis menggunakan `.map()` di dalam `<MapView>`.

### Kode Contoh Lengkap:

```jsx
// app/(tabs)/peta.js
import React, { useState } from 'react';
import { StyleSheet, View, Text, SafeAreaView } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';

// Data koordinat GPS kantor UDD PMI Lampung
const daftarCabangPMI = [
  {
    id: '1',
    namaCabang: 'UDD PMI Kota Bandar Lampung',
    alamat: 'Jl. Sam Ratulangi No. 105, Bandar Lampung',
    koordinat: { latitude: -5.39922, longitude: 105.25332 }
  },
  {
    id: '2',
    namaCabang: 'UDD PMI Kota Metro',
    alamat: 'Jl. ZA. Pagar Alam No. 5, Metro Timur',
    koordinat: { latitude: -5.11475, longitude: 106.12644 }
  },
  {
    id: '3',
    namaCabang: 'UDD PMI Kabupaten Pringsewu',
    alamat: 'Jl. Jend. Sudirman, Pringsewu Barat',
    koordinat: { latitude: -5.35242, longitude: 104.97544 }
  }
];

export default function TabPeta() {
  const [cabangTerpilih, setCabangTerpilih] = useState(null);

  const posisiAwalLampung = {
    latitude: -5.35,
    longitude: 105.15,
    latitudeDelta: 0.8, // Zoom agak jauh agar ketiga kota terlihat sekaligus
    longitudeDelta: 0.8,
  };

  return (
    <SafeAreaView style={styles.area}>
      <View style={styles.kontainer}>
        
        {/* PANEL INFO DINAMIS BAWAH */}
        {cabangTerpilih && (
          <View style={styles.panelBawah}>
            <Text style={styles.labelMerah}>CABANG TERPILIH</Text>
            <Text style={styles.namaCabangTeks}>{cabangTerpilih.namaCabang}</Text>
            <Text style={styles.alamatTeks}>{cabangTerpilih.alamat}</Text>
          </View>
        )}

        {/* PETA UTAMA */}
        <MapView
          style={styles.petaFisik}
          initialRegion={posisiAwalLampung}
        >
          {/* Loop data koordinat untuk menancapkan marker */}
          {daftarCabangPMI.map((cabang) => (
            <Marker
              key={cabang.id}
              coordinate={cabang.koordinat}
              pinColor="#dc2626" // Warna merah bendera PMI
              onPress={() => setCabangTerpilih(cabang)} // Tangkap event ketukan jarum
            >
              {/* Callout adalah balon teks kecil yang melayang saat marker diketuk */}
              <Callout tooltip={false}>
                <View style={styles.balonTeks}>
                  <Text style={styles.judulCallout}>{cabang.namaCabang}</Text>
                  <Text style={styles.subCallout}>Ketuk untuk info lengkap</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, backgroundColor: '#ffffff' },
  kontainer: { flex: 1 },
  petaFisik: { flex: 1, width: '100%' },
  balonTeks: { padding: 8, maxWidth: 180 },
  judulCallout: { fontSize: 11, fontWeight: 'bold', color: '#1e293b' },
  subCallout: { fontSize: 9, color: '#64748b', marginTop: 2 },
  panelBawah: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    zIndex: 99,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  labelMerah: { fontSize: 8, fontWeight: '900', color: '#ef4444', letterSpacing: 1.5 },
  namaCabangTeks: { fontSize: 13, fontWeight: 'bold', color: '#0f172a', marginTop: 4 },
  alamatTeks: { fontSize: 10, color: '#64748b', marginTop: 2, lineHeight: 14 }
});
```

---

## 3. Latihan Soal Mandiri
1. Analisis cara penggunaan properti `pinColor` di komponen `<Marker>` di atas.
2. Modifikasi kode agar warna pin penanda kantor cabang UDD PMI Bandar Lampung (ID: 1) berwarna hijau (`#16a34a`), sedangkan cabang Metro dan Pringsewu tetap berwarna merah.
3. *Petunjuk*: Gunakan operator ternary `cabang.id === '1' ? '#16a34a' : '#dc2626'` di dalam properti `pinColor`.

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode modifikasi bagian `<Marker>` solusi yang benar:

```jsx
// Bagian map rendering marker di app/(tabs)/peta.js
{daftarCabangPMI.map((cabang) => (
  <Marker
    key={cabang.id}
    coordinate={cabang.koordinat}
    // Set warna pin dinamis sesuai ID cabang
    pinColor={cabang.id === '1' ? '#16a34a' : '#dc2626'} 
    onPress={() => setCabangTerpilih(cabang)}
  >
    <Callout>
      <View style={styles.balonTeks}>
        <Text style={styles.judulCallout}>{cabang.namaCabang}</Text>
        <Text style={styles.subCallout}>Ketuk untuk info lengkap</Text>
      </View>
    </Callout>
  </Marker>
))}
```
*Mengapa Callout membutuhkan view pembungkus?:* Komponen `<Callout>` dirancang untuk menggambar popup gelembung penunjuk di atas marker. Tanpa tag `<View>` di dalamnya, baris teks anak tidak akan memiliki penataan margin yang pas dan rentan pecah pada rendering sistem Android.
*Apa fungsi zIndex: 99 pada panelBawah?:* MapView digambar langsung oleh engine grafis hardware HP (GPU). Jika kita tidak menyertakan properti `zIndex: 99` pada kontainer absolut `panelBawah`, panel informasi visual tersebut akan tenggelam/tertutup di bawah gambar peta dan tidak bisa disentuh oleh jempol pengguna.
