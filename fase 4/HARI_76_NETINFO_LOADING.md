# Hari 76: Penanganan Status Jaringan & Indikator Loading di Mobile
## Menampilkan Animasi Loading Berputar & Deteksi Sinyal Offline di HP

Selamat datang di Hari 76! Hari ini kita akan mempelajari cara menangani **Status Jaringan** (mendeteksi jika HP relawan kehilangan sinyal internet/offline) dan merancang **Indikator Loading** yang halus agar aplikasi tidak terlihat membeku (hang) saat mengirim data.

Di handphone, jaringan internet sangat fluktuatif (misal saat relawan masuk ke area parkir bawah tanah UDD yang tidak ada sinyal). Jika aplikasi kita mencoba menembak API tanpa mengecek status internet, aplikasi akan terus mematung (blank loading) tanpa kepastian. Kita harus mendeteksi status offline ini secara cerdas.

---

## 1. Pentingnya Status Jaringan & Loading Indicator

### 💡 Analogi Dunia Nyata: "Mengirim Surat di Kantor Pos yang Sedang Tutup"
*   **Aplikasi Tanpa Cek Sinyal**: Anda berdiri di depan loket kantor pos yang sedang tutup total (HP offline). Anda terus berdiri mematung di sana selama 3 jam berharap ada petugas yang datang mengambil surat Anda. (Sangat membuang waktu).
*   **Aplikasi Dengan Cek Sinyal**: Sebelum Anda melangkah keluar rumah, Anda melirik jendela dan melihat badai petir besar menyambar gardu listrik kantor pos (Aplikasi mendeteksi offline). Anda langsung memutuskan menunda keberangkatan dan menempelkan memo di kulkas: *"Kantor pos mati listrik, surat akan diantar setelah badai reda"* (**Pesan status Offline**).
*   **Loading Indicator**: Saat Anda menyerahkan surat ke petugas, petugas memberikan nomor resi dan berkata *"Tunggu sebentar, saya sedang mengetik data Anda"* sambil jari-jemarinya mengetik cepat di keyboard. Anda melihat pergerakan fisik tersebut sehingga Anda tahu proses sedang berjalan. (**ActivityIndicator** berputar).

---

## 2. Pemasangan Pustaka Detektor Sinyal
Kita menggunakan pustaka komunitas Expo bernama `@react-native-community/netinfo`:
```bash
npx expo install @react-native-community/netinfo
```

---

## 3. Studi Kasus PMI: Halaman Pengiriman Form Darurat Pendonor

### Kode Contoh Lengkap:

```jsx
// app/kirim-darurat.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, Alert, SafeAreaView } from 'react-native';
import NetInfo from '@react-native-community/netinfo'; // Pustaka deteksi internet
import { WifiOff, Send } from 'lucide-react-native';

export default function KirimDarurat() {
  const [apakahOnline, setApakahOnline] = useState(true);
  const [loading, setLoading] = useState(false);

  // Pengecekan status internet secara berkala
  useEffect(() => {
    // Berlangganan (subscribe) ke status sinyal HP
    const unsubscribe = NetInfo.addEventListener(state => {
      setApakahOnline(state.isConnected);
    });

    // Bersihkan langganan saat halaman ditutup
    return () => unsubscribe();
  }, []);

  const handleKirimData = () => {
    // 1. Cegah pengiriman jika sinyal HP putus
    if (!apakahOnline) {
      Alert.alert(
        "Koneksi Terputus",
        "Ponsel Anda sedang tidak terhubung ke internet. Mohon cari tempat bersinyal bagus lalu coba kembali!"
      );
      return;
    }

    // 2. Jika online, jalankan loading
    setLoading(true);

    // Simulasi pengiriman data ke server backend selama 3 detik
    setTimeout(() => {
      setLoading(false);
      Alert.alert("✓ Sukses", "Laporan CITO darurat berhasil terkirim ke server pusat!");
    }, 300);
  };

  return (
    <SafeAreaView style={styles.area}>
      <View style={styles.kontainer}>
        
        {/* WIDGET PERINGATAN OFFLINE */}
        {!apakahOnline && (
          <View style={styles.kotakPeringatan}>
            <WifiOff color="#991b1b" size={16} />
            <Text style={styles.teksPeringatan}>Ponsel Anda sedang Offline (Tanpa Sinyal)</Text>
          </View>
        )}

        <Text style={styles.judul}>Kirim Laporan CITO Darurat</Text>
        <Text style={styles.deskripsi}>
          Gunakan tombol di bawah untuk menyiarkan kebutuhan darah kritis UDD ke seluruh HP relawan terdaftar.
        </Text>

        {/* TOMBOL DENGAN LOADING DILINDUNGI STATUS SINYAL */}
        <TouchableOpacity
          style={[styles.tombol, !apakahOnline && styles.tombolDisabled]}
          onPress={handleKirimData}
          disabled={loading || !apakahOnline}
        >
          {loading ? (
            // ActivityIndicator adalah animasi roda berputar native bawaan HP
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <View style={styles.barisTeks}>
              <Send color="#ffffff" size={14} />
              <Text style={styles.teksTombol}>Siarkan Laporan</Text>
            </View>
          )}
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, backgroundColor: '#ffffff' },
  kontainer: { padding: 24 },
  kotakPeringatan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#fef2f2',
    borderColor: '#fee2e2',
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  teksPeringatan: { fontSize: 11, color: '#991b1b', fontWeight: 'bold' },
  judul: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  deskripsi: { fontSize: 12, color: '#64748b', marginTop: 6, marginBottom: 24, lineHeight: 18 },
  tombol: {
    backgroundColor: '#0f172a',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    height: 48, // Set tinggi absolut agar tombol tidak mengecil saat loading berputar menggantikan teks
  },
  tombolDisabled: { backgroundColor: '#cbd5e1' },
  barisTeks: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  teksTombol: { color: '#ffffff', fontWeight: 'bold', fontSize: 12 }
});
```

---

## 4. Latihan Soal Mandiri
1. Analisis penggunaan hook `useEffect` dengan return cleanup `unsubscribe()` di atas.
2. Mengapa membersihkan langganan event listener (`unsubscribe`) sangat wajib dilakukan saat komponen ditutup/unmount? Jelaskan dampaknya terhadap performa HP jika kita melewatkan baris pembersih tersebut.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban Analitis Performa Mobile:
1.  **Fungsi Cleanup Return `unsubscribe()`**: Saat kita mendaftarkan event listener (`NetInfo.addEventListener`), sistem operasi HP akan menyisihkan satu jalur memori aktif untuk terus memantau sinyal pemancar Wi-Fi/Seluler di belakang layar.
2.  **Dampak Kebocoran Memori (Memory Leak)**: Jika relawan berpindah halaman profil $\rightarrow$ halaman peta $\rightarrow$ halaman profil secara berulang kali, dan kita tidak membersihkan langganan tersebut saat halaman ditutup, React Native akan membuat duplikat listener baru terus-menerus di memori RAM HP.
3.  **Akibat Fatal**: Memori RAM ponsel lama-kelamaan akan penuh terisi oleh ribuan listener hantu yang tidak terpakai. HP pengguna akan terasa sangat panas, baterai cepat boros, dan aplikasi mobile DonorKu akan ditutup paksa secara tiba-tiba oleh sistem operasi Android/iOS (*Crash Force Close*) akibat kehabisan sisa memori RAM perangkat.
