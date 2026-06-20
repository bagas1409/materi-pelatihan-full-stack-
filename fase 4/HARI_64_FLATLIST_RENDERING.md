# Hari 64: Rendering List Efisien di HP - FlatList
## Menampilkan Daftar Riwayat Donor Relawan yang Panjang Secara Lancar Tanpa Lag

Selamat datang di Hari 64! Hari ini kita akan mempelajari komponen terpenting untuk merender data dalam jumlah banyak di handphone: **`<FlatList>`**.

Di web, kita merender list menggunakan `.map()` di dalam tag `<ul>` atau `<div>`. Namun di HP, jika kita merender 10.000 data relawan menggunakan `.map()`, HP akan mencoba menggambar seluruh 10.000 data tersebut secara bersamaan di memori RAM meskipun layar HP hanya cukup menampilkan 5 data saja. Ini akan membuat aplikasi HP langsung macet, panas, dan mogok (force close). Kita harus belajar teknik daur ulang rendering menggunakan `FlatList`.

---

## 1. Apa itu FlatList?

### 💡 Analogi Dunia Nyata: "Rol Kertas Kasir vs Papan Reklame Berputar"
*   **Rendering `.map()` (Rol Kertas Kasir)**: Anda membentangkan kertas struk kasir sepanjang 10 meter ke bawah lantai untuk dibaca. Seluruh kertas menghabiskan tempat, memboroskan kertas, dan berantakan mengotori ruangan.
*   **Rendering `FlatList` (Papan Reklame Berputar / Billboard)**: Anda memiliki papan besi reklame di pinggir jalan yang hanya muat ditempeli **3 lembar poster**. Setiap kali gulungan berputar ke bawah, poster atas yang sudah tidak terlihat dilepas oleh mesin, dicetak ulang isinya, lalu dipasang di bawah untuk menampilkan data berikutnya. Anda hanya butuh 3 lembar kertas fisik untuk menampilkan 100 iklan bergantian!

`FlatList` di React Native hanya merender item yang **sedang terlihat di layar**. Item yang tergulung ke atas akan langsung dihancurkan dari memori RAM, lalu didaur ulang untuk menggambar item baru yang muncul dari bawah. Performa aplikasi tetap 100% lancar dan dingin!

---

## 2. Tiga Atribut Wajib FlatList
*   **`data`**: Array data utama yang ingin ditampilkan (misal daftar relawan).
*   **`renderItem`**: Fungsi koki gambar yang menentukan bagaimana rupa desain satu baris kartu data tersebut.
*   **`keyExtractor`**: Fungsi penanda kunci unik (ID) untuk tiap baris agar React Native tidak bingung mencocokkan data.

---

## 3. Studi Kasus PMI: Riwayat Donor Darah Relawan

Kita akan merender riwayat donor darah seorang relawan secara dinamis.

### Kode Contoh Lengkap:

```jsx
// src/screens/RiwayatDonor.js
import React from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView } from 'react-native';

// Data tiruan riwayat donor
const databaseRiwayat = [
  { id: '1', tanggal: '12 Jan 2026', lokasi: 'PMI Cabang Lampung Selatan', jumlah: '1 Kantong', status: 'SUKSES' },
  { id: '2', tanggal: '15 Mar 2026', lokasi: 'PMI Kota Bandar Lampung', jumlah: '1 Kantong', status: 'SUKSES' },
  { id: '3', tanggal: '20 Mei 2026', lokasi: 'Klinik Urip Sumoharjo', jumlah: '1 Kantong', status: 'BATAL', alasan: 'Hb Rendah' },
  { id: '4', tanggal: '25 Agt 2026', lokasi: 'PMI Cabang Pringsewu', jumlah: '1 Kantong', status: 'SUKSES' },
];

export default function RiwayatDonor() {
  // Fungsi koki penggambar kartu riwayat (renderItem)
  const gambarKartuBaris = ({ item }) => {
    const apakahSukses = item.status === 'SUKSES';

    return (
      <View style={styles.kartu}>
        <View style={styles.barisAtas}>
          <Text style={styles.tanggalTeks}>{item.tanggal}</Text>
          
          {/* Lencana Status */}
          <View style={[
            styles.lencana, 
            apakahSukses ? styles.lencanaHijau : styles.lencanaMerah
          ]}>
            <Text style={[
              styles.teksLencana, 
              apakahSukses ? styles.teksHijau : styles.teksMerah
            ]}>
              {item.status}
            </Text>
          </View>
        </View>

        <Text style={styles.lokasiTeks}>{item.lokasi}</Text>

        {apakahSukses ? (
          <Text style={styles.infoJumlah}>Volume: {item.jumlah}</Text>
        ) : (
          <Text style={styles.alasanBatal}>Keterangan Gagal: {item.alasan}</Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.areaAman}>
      <View style={styles.kontainer}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.judul}>Kartu Riwayat Donor</Text>
          <Text style={styles.subjudul}>Catatan sumbangsih kemanusiaan Anda.</Text>
        </View>

        {/* FLATLIST RENDERING */}
        <FlatList
          data={databaseRiwayat}
          renderItem={gambarKartuBaris}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listPadding} // Margin bawah list agar tidak terpotong
          showsVerticalScrollIndicator={false} // Menyembunyikan garis scroll abu-abu di samping
        />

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
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 20,
  },
  judul: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subjudul: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  listPadding: {
    paddingBottom: 24,
  },
  kartu: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  barisAtas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tanggalTeks: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94a3b8',
  },
  lencana: {
    paddingHorizontal: 8,
    paddingValue: 4,
    borderRadius: 8,
    borderWidth: 0.5,
  },
  lencanaHijau: {
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
  },
  lencanaMerah: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  teksLencana: {
    fontSize: 9,
    fontWeight: '800',
  },
  teksHijau: {
    color: '#16a34a',
  },
  teksMerah: {
    color: '#dc2626',
  },
  lokasiTeks: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  infoJumlah: {
    fontSize: 11,
    color: '#475569',
    marginTop: 6,
  },
  alasanBatal: {
    fontSize: 11,
    color: '#b91c1c',
    fontStyle: 'italic',
    marginTop: 6,
  },
});
```

---

## 4. Latihan Soal Mandiri
1. Buatlah list data event donor darah keliling menggunakan `FlatList` di HP.
2. Buat array data `databaseEvent` berisi 3 objek (id, namaEvent, kuotaRelawan).
3. Buat rancangan visual kartu event sederhana dan tampilkan menggunakan `FlatList`.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode komponen list event solusi yang benar:

```jsx
// src/screens/ListEventMobile.js
import React from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView } from 'react-native';

const databaseEvent = [
  { id: '1', nama: 'Donor Darah Kampus UBL', kuota: 100 },
  { id: '2', productName: 'Aksi Kemanusiaan Mall Kartini', kuota: 250 },
  { id: '3', nama: 'Donor Darah Sukarela Ramadhan', kuota: 50 }
];

export default function ListEventMobile() {
  const renderItem = ({ item }) => (
    <View style={styles.cardEvent}>
      <Text style={styles.namaEvent}>{item.nama || item.productName}</Text>
      <Text style={styles.kuotaTeks}>Kuota Tersisa: {item.kuota} Kursi</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <FlatList
        data={databaseEvent}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cardEvent: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 10
  },
  namaEvent: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1e293b'
  },
  kuotaTeks: {
    fontSize: 11,
    color: '#ef4444',
    marginTop: 4,
    fontWeight: '600'
  }
});
```
*Mengapa keyExtractor wajib dipasang di FlatList?:* React Native mendaur ulang kartu visual yang keluar dari layar. Agar React Native tidak salah memasukkan data Budi ke kartu milik Siti saat pengguna melakukan gulir cepat (scrolling), React Native membutuhkan kunci pengenal unik (`keyExtractor`) untuk melacak status masing-masing data secara akurat.
*Apa fungsi contentContainerStyle?:* Untuk memberikan padding/margin khusus pada area pembungkus isi list bagian dalam (scrollable area). Menggunakan properti `style` biasa pada FlatList hanya akan membatasi kotak bingkainya saja, yang bisa mengakibatkan konten list terpotong jelek di bagian bawah saat digulir mentok.
