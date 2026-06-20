# Hari 75: Menghubungkan Form Mobile ke Server API Backend
## Fitur Tombol "Daftar Donor Antrean" di HP Mengirim Data ke Database Backend

Selamat datang di Hari 75! Hari ini kita akan menghubungkan aplikasi handphone kita ke server backend Express yang kita kembangkan di Fase 3.

Kita akan merakit fungsi **"Pendaftaran Antrean Donor Darah"**. Pengguna mengisi formulir di layar handphone mereka, mengetuk tombol daftar, lalu data tersebut dikirim menggunakan Axios menembus internet untuk disimpan ke database server pusat secara real-time.

---

## 1. Hambatan IP Localhost pada Emulator / HP Fisik

### 💡 Analogi Dunia Nyata: "Menghubungi Nomor Kamar Hotel yang Salah"
*   **Web (localhost)**: Saat mengetes web di komputer sendiri, alamat `localhost:5000` menunjuk ke diri sendiri (aman).
*   **HP Fisik / Emulator (localhost)**: Ponsel Anda adalah perangkat yang terpisah dari komputer Anda. Jika Anda menulis `localhost:5000` di dalam kode HP Anda, HP akan mencari server di dalam komponen fisiknya sendiri. Tentu saja server tidak ditemukan, dan request langsung dibatalkan (Network Error).
*   **Solusinya**: Kita harus menuliskan **IP Address Lokal Komputer** kita (contoh: `http://192.168.1.15:5000`) agar HP tahu jalan melompati jaringan Wi-Fi lokal menuju server komputer Anda.

---

## 2. Cara Mengetahui IP Lokal Komputer Anda
*   **Windows**: Buka Command Prompt (`cmd`), ketik **`ipconfig`**, lalu cari baris **`IPv4 Address`** (misal: `192.168.1.56`).
*   **Mac/Linux**: Buka terminal, ketik `ifconfig`, lalu cari alamat inet.

---

## 3. Studi Kasus PMI: Mengirim Data Antrean Pendonor Baru dari HP

### Langkah 1: Buat Konfigurasi Axios Mobile (`src/services/apiMobile.js`)
Kita gunakan IP komputer lokal kita (bukan localhost).

```javascript
// src/services/apiMobile.js
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// GANTI IP INI SESUAI IPv4 KOMPUTER ANDA!
const IP_KOMPUTER_ANDA = '192.168.1.56'; 

const apiMobile = axios.create({
  baseURL: `http://${IP_KOMPUTER_ANDA}:5000/api`,
  timeout: 10000,
});

// Otomatis sisipkan token JWT dari brankas SecureStore HP
apiMobile.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('token_auth_donorku');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiMobile;
```

### Langkah 2: Kode Form Pendaftaran Antrean di HP (`app/daftar-antrean.js`)

```jsx
// app/daftar-antrean.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import apiMobile from '../src/services/apiMobile'; // Panggil Axios Mobile

export default function DaftarAntrean() {
  const [namaPendonor, setNamaPendonor] = useState("");
  const [golonganDarah, setGolonganDarah] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleKirimPendaftaran = async () => {
    if (!namaPendonor || !golonganDarah) {
      Alert.alert("Formulir Kosong", "Mohon isi semua data!");
      return;
    }

    setLoading(true);
    try {
      // Tembak API POST ke backend
      const respon = await apiMobile.post('/relawan', {
        nama: namaPendonor,
        golongan: golonganDarah.toUpperCase() // Paksa huruf besar agar lolos Zod/Prisma
      });

      if (respon.data.sukses) {
        Alert.alert(
          "✓ Pendaftaran Sukses",
          "Nomor antrean Anda berhasil dicatat di server UDD PMI.",
          [{ text: "Kembali", onPress: () => router.back() }]
        );
      }
    } catch (error) {
      console.error(error);
      const pesanError = error.response?.data?.pesan || "Gagal terhubung ke server database.";
      Alert.alert("🚨 Pendaftaran Gagal", pesanError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.area}>
      <View style={styles.kontainer}>
        <Text style={styles.label}>Pendaftaran Antrean Donor</Text>
        
        <View style={styles.formGrup}>
          <Text style={styles.labelInput}>Nama Lengkap</Text>
          <TextInput
            style={styles.inputBox}
            placeholder="Ketik nama Anda..."
            value={namaPendonor}
            onChangeText={setNamaPendonor}
          />
        </View>

        <View style={styles.formGrup}>
          <Text style={styles.labelInput}>Golongan Darah (A/B/AB/O)</Text>
          <TextInput
            style={styles.inputBox}
            placeholder="Contoh: AB"
            autoCapitalize="characters" // Otomatis mengubah ketikan jempol menjadi huruf kapital
            maxLength={2}
            value={golonganDarah}
            onChangeText={setGolonganDarah}
          />
        </View>

        <TouchableOpacity 
          style={styles.tombolSubmit} 
          onPress={handleKirimPendaftaran}
          disabled={loading}
        >
          <Text style={styles.teksTombol}>
            {loading ? "Menghubungi Server..." : "Kirim Data Antrean"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, backgroundColor: '#ffffff' },
  kontainer: { padding: 24 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#1e293b', marginBottom: 24 },
  formGrup: { marginBottom: 16 },
  labelInput: { fontSize: 11, fontWeight: 'bold', color: '#64748b', marginBottom: 6 },
  inputBox: { borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, padding: 12, fontSize: 13 },
  tombolSubmit: { backgroundColor: '#dc2626', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  teksTombol: { color: '#ffffff', fontWeight: 'bold', fontSize: 12 }
});
```

---

## 4. Latihan Soal Mandiri
1. Amati penggunaan properti `autoCapitalize="characters"` pada kolom input Golongan Darah di atas.
2. Jelaskan fungsi properti tersebut bagi kenyamanan pengalaman mengetik relawan di HP.
3. Mengapa properti `autoCapitalize` ini tidak boleh dipasang pada kolom input alamat email atau password?

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban Pengalaman Pengguna (UX):
1.  **Fungsi `autoCapitalize="characters"`**: Properti ini secara native memaksa keyboard ponsel pengguna untuk menyalakan mode tombol huruf kapital (*Caps Lock*) otomatis saat kursor aktif di kolom tersebut. Hal ini menghindarkan relawan dari keharusan menekan tombol panah Shift secara manual untuk mengetik nama golongan darah seperti `"AB"`, `"O"`, dll.
2.  **Mengapa Dilarang di Email/Password**:
    *   **Email**: Format alamat email standar internasional wajib menggunakan huruf kecil (`budi@pmi.or.id`). Memaksa kapitalisasi akan membuat format email tidak valid dan merusak proses pencocokan akun di backend.
    *   **Password**: Password bersifat sensitif terhadap perbedaan huruf besar dan kecil (*case-sensitive*). Jika HP otomatis mengkapitalkan huruf pertama password saat diketik tanpa sepengetahuan user, user akan mengalami kegagalan login terus-menerus saat mencoba mengetik di perangkat komputer biasa.
    *   **Solusi Terbaik**: Untuk email dan password, selalu gunakan properti `autoCapitalize="none"`.
    *   **Tambahan Keamanan**: Pasang juga properti `autoComplete="off"` dan `textContentType="none"` pada kolom password agar HP tidak menyimpan data sandi di memori prediksi kamus teks otomatis keyboard ponsel.
    
