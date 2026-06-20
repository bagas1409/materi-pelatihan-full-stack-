# Hari 62: Antarmuka Mobile - Layouting dengan StyleSheet
## Merancang Halaman Beranda Aplikasi Mobile DonorKu dengan Flexbox

Selamat datang di Hari 62! Hari ini kita akan mempelajari cara mengatur tata letak (**Layouting**) elemen di layar handphone menggunakan **StyleSheet** dan konsep **Flexbox**.

Layar HP memiliki ukuran yang sangat beragam (mulai dari HP lipat mini hingga tablet lebar). Kita harus membuat tata letak yang luwes (responsif) menggunakan Flexbox agar susunan kartu stok darah tidak berantakan di layar manapun.

---

## 1. Konsep Flexbox di React Native

Di React Native, tata letak menggunakan model Flexbox. Secara default, arah penyusunan baris di React Native diatur secara vertikal ke bawah (**`flexDirection: 'column'`**), berbeda dengan CSS web yang default-nya horizontal ke kanan (`row`).

### Tiga Atribut Kunci Flexbox:
1.  **`flexDirection`**: Mengatur arah aliran anak elemen.
    *   `'column'` (default): Menyusun dari atas ke bawah.
    *   `'row'`: Menyusun dari kiri ke kanan.
2.  **`justifyContent`**: Mengatur keselarasan elemen sejajar dengan arah aliran utama.
    *   `'flex-start'`, `'center'`, `'flex-end'`, `'space-between'`.
3.  **`alignItems`**: Mengatur keselarasan elemen yang tegak lurus dengan arah aliran utama (persilangan).

---

## 2. Studi Kasus PMI: Grid Ringkasan Stok Darah Darurat di HP

Kita akan merancang layar beranda yang menyusun baris informasi darurat UDD PMI Lampung secara vertikal, namun menyusun data stok golongan darah A, B, AB, O secara menyamping (horizontal grid) menggunakan `flexDirection: 'row'`.

### Kode Contoh Lengkap:

```jsx
// src/screens/BerandaStok.js
import React from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';

export default function BerandaStok() {
  return (
    // SafeAreaView mencegah konten menabrak lekukan kamera poni/notch atas iPhone/Android
    <SafeAreaView style={styles.areaAman}>
      <View style={styles.kontainer}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.teksKecil}>SELAMAT DATANG</Text>
          <Text style={styles.teksUtama}>Halo Pendonor Lampung</Text>
        </View>

        {/* KARTU STATUS UTAMA */}
        <View style={styles.kartuUtama}>
          <Text style={styles.labelDarurat}>🚨 DARURAT (CITO)</Text>
          <Text style={styles.judulKartu}>RS Mitra Husada Butuh Golongan O</Text>
          <Text style={styles.detailKartu}>Dibutuhkan segera 3 kantong darah segar.</Text>
        </View>

        {/* SECTION JUDUL */}
        <Text style={styles.judulSection}>Stok Darah UDD Hari Ini</Text>

        {/* GRID GOLONGAN DARAH (Flex Row) */}
        <View style={styles.gridContainer}>
          
          {/* Baris Kiri */}
          <View style={styles.barisGrid}>
            <View style={styles.kotakStok}>
              <Text style={styles.hurufGol}>A</Text>
              <Text style={styles.jumlahKantong}>25 Kantong</Text>
            </View>
            <View style={[styles.kotakStok, styles.kotakMerah]}>
              <Text style={[styles.hurufGol, styles.teksPutih]}>O</Text>
              <Text style={[styles.jumlahKantong, styles.teksPutih]}>8 Kantong (Kritis)</Text>
            </View>
          </View>

          {/* Baris Kanan */}
          <View style={styles.barisGrid}>
            <View style={styles.kotakStok}>
              <Text style={styles.hurufGol}>B</Text>
              <Text style={styles.jumlahKantong}>40 Kantong</Text>
            </View>
            <View style={styles.kotakStok}>
              <Text style={styles.hurufGol}>AB</Text>
              <Text style={styles.jumlahKantong}>12 Kantong</Text>
            </View>
          </View>

        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  areaAman: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  kontainer: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  teksKecil: {
    fontSize: 9,
    fontWeight: '900',
    color: '#94a3b8',
    letterSpacing: 1.5,
  },
  teksUtama: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 2,
  },
  kartuUtama: {
    backgroundColor: '#fef2f2',
    borderColor: '#fee2e2',
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
  },
  labelDarurat: {
    fontSize: 9,
    fontWeight: '900',
    color: '#ef4444',
    letterSpacing: 1,
  },
  judulKartu: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#991b1b',
    marginTop: 6,
  },
  detailKartu: {
    fontSize: 11,
    color: '#b91c1c',
    marginTop: 4,
  },
  judulSection: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#475569',
    marginBottom: 12,
  },
  gridContainer: {
    gap: 12, // Memberi jarak antar kotak grid
  },
  barisGrid: {
    flexDirection: 'row', // Menyusun kotak menyamping secara horizontal
    gap: 12,
  },
  kotakStok: {
    flex: 1, // Membagi lebar baris sama rata (50% - 50%)
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kotakMerah: {
    backgroundColor: '#ef4444', // Highlight warna merah untuk stok kritis
    borderColor: '#dc2626',
  },
  hurufGol: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1e293b',
  },
  jumlahKantong: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
  teksPutih: {
    color: '#ffffff',
  },
});
```

---

## 3. Latihan Soal Mandiri
1. Modifikasi layout di atas.
2. Tambahkan satu baris status di bagian bawah beranda berbentuk horizontal row (`flexDirection: 'row'`) berisi dua kolom:
   * Kolom Kiri: Teks *"Total Pendonor Terdaftar"*
   * Kolom Kanan: Teks *"450 Jiwa"* ber-font bold tebal berwarna merah.
3. Sejajarkan letak kiri-kanan kolom tersebut secara merata menggunakan properti `justifyContent: 'space-between'`.

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode komponen tambahan solusi yang benar:

```jsx
// Sisipkan di App.js / BerandaStok.js di bagian bawah setelah gridContainer
<View style={styles.panelBawah}>
  <Text style={styles.teksInfoRelawan}>Total Pendonor Terdaftar</Text>
  <Text style={styles.angkaRelawan}>450 Jiwa</Text>
</View>
```

```javascript
// Tambahan di dalam StyleSheet.create
panelBawah: {
  flexDirection: 'row', // Menyusun teks mendatar ke kanan
  justifyContent: 'space-between', // Mendorong kolom kiri ke mentok kiri dan kolom kanan ke mentok kanan
  alignItems: 'center', // Sejajarkan tinggi tengah teks secara vertikal
  backgroundColor: '#ffffff',
  borderWidth: 1,
  borderColor: '#e2e8f0',
  borderRadius: 16,
  padding: 16,
  marginTop: 20, // Memberi jarak dari grid di atasnya
},
teksInfoRelawan: {
  fontSize: 12,
  fontWeight: '600',
  color: '#64748b',
},
angkaRelawan: {
  fontSize: 13,
  fontWeight: '900',
  color: '#ef4444', // Warna merah cerah
}
```
*Mengapa SafeAreaView sangat krusial digunakan di HP modern?:* HP modern memiliki poni kamera (*notch*) atau sensor sidik jari di bawah layar. Menggunakan `<View>` biasa bisa menyebabkan teks menu atas Anda tertutup oleh bentuk baterai atau poni kamera HP. `<SafeAreaView>` mendeteksi area fisik layar yang aman dan otomatis memberi margin pelindung atas-bawah.
*Apa fungsi flex: 1 pada kontainer utama?:* Menginstruksikan komponen agar melar dan menggunakan seluruh ruang tinggi layar HP yang tersedia. Tanpa `flex: 1`, tinggi kontainer hanya akan setinggi isi teksnya saja, dan warna latar belakang abu-abu terang tidak akan menutup seluruh layar bagian bawah HP.
