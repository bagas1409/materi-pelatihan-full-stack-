# Hari 68: Navigasi Stack & Detail Halaman
## Berpindah Dari List Agenda ke Halaman Detail Event Donor Darah Secara Dinamis

Selamat datang di Hari 68! Hari ini kita akan mempelajari tentang **Stack Navigation** (Navigasi Tumpukan) dan cara menangkap parameter ID dinamis di HP menggunakan hook **`useLocalSearchParams`** bawaan Expo Router.

Tujuan kita adalah agar saat pengguna mengetuk salah satu kartu event donor di list agenda, aplikasi akan membuka layar detail event tersebut dan menampilkan detail informasi sesuai ID yang diketuk.

---

## 1. Konsep Stack (Tumpukan Kartu)

### 💡 Analogi Dunia Nyata: "Tumpukan Kartu As di Atas Meja"
Bayangkan Anda memiliki meja kayu kosong (Layar Utama HP).
* Saat aplikasi pertama kali dibuka, Anda menaruh kartu **"List Event"** di atas meja. (Ini adalah halaman dasar).
* Ketika pengguna mengetuk event nomor 12, Anda mengambil kartu baru bernama **"Detail Event 12"** lalu menumpuknya tepat di atas kartu "List Event". Kartu lama tertutup di bawahnya.
* Ketika pengguna menekan tombol panah **"Kembali" (Back)** di pojok kiri atas HP, Anda menarik kartu "Detail Event 12" dari meja dan membuangnya. Kartu lama "List Event" yang berada di bawahnya otomatis terlihat kembali.

Ini dinamakan **Stack Navigation** — halaman yang ditumpuk secara berurutan.

---

## 2. Struktur Rute Dinamis di Mobile
Untuk menangkap ID dinamis, kita membuat file dengan kurung siku **`[namaVariabel].js`** di dalam struktur folder:

```
app/
├── (tabs)/
│   └── event.js        // List Event (Halaman dasar)
└── detail-event/
    └── [id].js         // Detail Event Dinamis berdasarkan ID
```

---

## 3. Studi Kasus PMI: Navigasi Detil Event Donor Keliling

### Langkah 1: Buat Rute Halaman Detail Dinamis (`app/detail-event/[id].js`)
Kita gunakan hook `useLocalSearchParams` untuk menangkap ID yang dikirim dari halaman depan.

```jsx
// app/detail-event/[id].js
import React from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MapPin, Calendar, ArrowLeft } from 'lucide-react-native';

export default function DetailEvent() {
  // 1. Tangkap parameter ID dari alamat URL
  const { id, nama, lokasi } = useLocalSearchParams();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.area}>
      {/* TOMBOL KEMBALI KUSTOM */}
      <View style={styles.headerKustom}>
        <ArrowLeft color="#1e293b" size={20} onPress={() => router.back()} />
        <Text style={styles.headerJudul}>Informasi Agenda</Text>
      </View>

      <View style={styles.konten}>
        {/* LENCANA ID */}
        <Text style={styles.labelID}>KODE AGENDA: EVT-{id}</Text>
        
        {/* JUDUL */}
        <Text style={styles.judulEvent}>{nama || "Event Donor Lampung"}</Text>
        
        {/* LOKASI */}
        <View style={styles.barisInfo}>
          <MapPin color="#ef4444" size={16} />
          <Text style={styles.teksInfo}>{lokasi || "Lokasi tidak tertera"}</Text>
        </View>

        {/* SIMULASI HARI */}
        <View style={styles.barisInfo}>
          <Calendar color="#3b82f6" size={16} />
          <Text style={styles.teksInfo}>Mulai Pukul: 08.00 s.d 13.00 WIB</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, backgroundColor: '#ffffff' },
  headerKustom: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    gap: 12,
  },
  headerJudul: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  konten: { padding: 24 },
  labelID: { fontSize: 9, fontWeight: 'bold', color: '#94a3b8', letterSpacing: 1 },
  judulEvent: { fontSize: 18, fontWeight: '900', color: '#0f172a', marginTop: 8, marginBottom: 16 },
  barisInfo: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  teksInfo: { fontSize: 12, color: '#475569', fontWeight: '500' },
});
```

### Langkah 2: Buat Navigasi Trigger di Halaman List (`app/(tabs)/event.js`)
Kita gunakan hook **`useRouter`** untuk memicu perpindahan program secara dinamis lewat kode JavaScript.

```jsx
// app/(tabs)/event.js
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

export default function TabEvent() {
  const router = useRouter();

  const handlePilihEvent = (id, nama, lokasi) => {
    // Pindah ke layar detail sambil membawa parameter pelengkap
    router.push({
      pathname: `/detail-event/${id}`,
      params: { nama: nama, lokasi: lokasi }
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <View style={{ padding: 20 }}>
        
        {/* KARTU EVENT 1 */}
        <TouchableOpacity 
          style={styles.kartu}
          onPress={() => handlePilihEvent("889", "Donor Darah Sukarela Ramadan", "Mall Boemi Kedaton")}
        >
          <Text style={styles.nama}>Donor Darah Sukarela Ramadan</Text>
          <Text style={styles.lokasi}>Klik untuk melihat detail lokasi...</Text>
        </TouchableOpacity>

        {/* KARTU EVENT 2 */}
        <TouchableOpacity 
          style={styles.kartu}
          onPress={() => handlePilihEvent("990", "Aksi Donor Darah Bhayangkara", "Aula Polda Lampung")}
        >
          <Text style={styles.nama}>Aksi Donor Darah Bhayangkara</Text>
          <Text style={styles.lokasi}>Klik untuk melihat detail lokasi...</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  kartu: { backgroundColor: '#ffffff', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e2e8f0', marginBottom: 12 },
  nama: { fontSize: 13, fontWeight: 'bold', color: '#1e293b' },
  lokasi: { fontSize: 11, color: '#64748b', marginTop: 4 },
});
```

---

## 4. Latihan Soal Mandiri
1. Analisis alur pengiriman parameter `params` pada fungsi `handlePilihEvent` di atas.
2. Tambahkan parameter baru bernama `kuota` berisi angka (misal: `"150 kursi"`).
3. Tangkap parameter `kuota` tersebut di halaman `[id].js` menggunakan `useLocalSearchParams` dan tampilkan di layar.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah modifikasi penambahan parameter kuota solusi yang benar:

### Modifikasi Pengiriman di `app/(tabs)/event.js`:
```javascript
router.push({
  pathname: `/detail-event/${id}`,
  params: { 
    nama: nama, 
    lokasi: lokasi, 
    kuota: "150 Kursi" // Tambahan parameter baru
  }
});
```

### Modifikasi Penampilan di `app/detail-event/[id].js`:
```jsx
// 1. Tangkap variabel kuota
const { id, nama, lokasi, kuota } = useLocalSearchParams();

// 2. Render di dalam visual return
<View style={styles.barisInfo}>
  <Text style={styles.teksInfo}>Kuota Tersedia: {kuota || "Tidak terhingga"}</Text>
</View>
```
*Mengapa router.push() digunakan dibanding Link?:* `Link` sangat baik untuk perpindahan rute statis polos. Namun untuk rute dinamis yang memerlukan logika tambahan sebelum berpindah (seperti memeriksa status kuota event atau validasi hak akses), menggunakan fungsi programatik `router.push()` memberikan fleksibilitas baris kode JavaScript yang jauh lebih tinggi.
*Bagaimana cara kerja router.back()?:* Fungsi ini bertugas menutup layar tumpukan paling atas secara manual. Ini setara dengan menekan tombol back fisik di bagian bawah HP Android.
