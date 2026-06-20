# Hari 63: Komponen Input & Form Mobile
## Membuat Formulir Kuesioner Kelayakan Donor Darah Relawan di Layar HP

Selamat datang di Hari 63! Hari ini kita akan mempelajari cara membuat **Formulir Input** di aplikasi mobile menggunakan komponen native **`<TextInput>`** dan mengelola state interaktifnya di React Native.

Di web, kita menggunakan tag `<input type="text">`. Di HP, kita menggunakan `<TextInput>` dengan fitur pengaturan keyboard HP (misal: memunculkan khusus keyboard angka untuk input nomor HP/usia agar mempermudah jempol pengetik).

---

## 1. Komponen Utama Formulir di Mobile

1.  **`<TextInput>`**: Bidang kosong tempat jempol pengguna mengetik karakter huruf atau angka.
    *   `keyboardType="numeric"`: Memaksa HP hanya memunculkan papan tombol angka.
    *   `secureTextEntry={true}`: Menyembunyikan ketikan teks menjadi bulatan hitam (sangat penting untuk password).
2.  **`<Switch>`**: Tombol geser ON/OFF boolean (seperti sakelar lampu).
3.  **`<TouchableOpacity>`**: Tombol penyerahan form (Submit) kustom yang bisa diberi warna latar belakang dan membal lembut saat disentuh.

---

## 2. Studi Kasus PMI: Kuesioner Kelayakan Donor Darah Relawan

Sebelum donor darah, relawan wajib mengisi 3 syarat kelayakan di HP mereka: nama, usia (minimal 17 tahun), dan status apakah mereka cukup tidur tadi malam (minimal 5 jam).

### Kode Contoh Lengkap:

```jsx
// src/screens/KuesionerDonor.js
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Switch, 
  TouchableOpacity, 
  SafeAreaView, 
  Alert 
} from 'react-native';

export default function KuesionerDonor() {
  const [nama, setNama] = useState("");
  const [usia, setUsia] = useState("");
  const [cukupTidur, setCukupTidur] = useState(false);

  const cekKelayakanSubmit = () => {
    // Validasi input
    if (!nama || !usia) {
      Alert.alert("Form Kosong", "Mohon isi nama dan usia Anda!");
      return;
    }

    const angkaUsia = parseInt(usia);

    // Rumus kelayakan medis PMI
    if (angkaUsia >= 17 && cukupTidur) {
      Alert.alert(
        "✓ LAYAK DONOR",
        `Halo ${nama}, syarat dasar terpenuhi! Silakan menuju loket tensi darah terdekat.`
      );
    } else {
      Alert.alert(
        "🚨 BELUM LAYAK",
        "Maaf, Anda belum memenuhi kualifikasi dasar donor (Usia wajib >= 17 tahun dan cukup tidur malam)."
      );
    }
  };

  return (
    <SafeAreaView style={styles.areaAman}>
      <View style={styles.kontainer}>
        
        {/* HEADER */}
        <View className="mb-6">
          <Text style={styles.labelPMI}>SKRINING AWAL</Text>
          <Text style={styles.judul}>Kuesioner Donor</Text>
          <Text style={styles.subjudul}>Jawab jujur demi keamanan penerima donor darah.</Text>
        </View>

        {/* INPUT NAMA */}
        <View style={styles.grupInput}>
          <Text style={styles.labelForm}>Nama Lengkap Relawan</Text>
          <TextInput
            placeholder="Ketik nama sesuai KTP..."
            value={nama}
            onChangeText={(teks) => setNama(teks)}
            style={styles.inputBox}
            placeholderTextColor="#94a3b8"
          />
        </View>

        {/* INPUT USIA */}
        <View style={styles.grupInput}>
          <Text style={styles.labelForm}>Usia Anda (Tahun)</Text>
          <TextInput
            placeholder="Contoh: 23"
            value={usia}
            onChangeText={(angka) => setUsia(angka)}
            keyboardType="numeric" // Memunculkan keyboard angka di HP!
            style={styles.inputBox}
            placeholderTextColor="#94a3b8"
          />
        </View>

        {/* SWITCH INPUT (TIDUR CUKUP) */}
        <View style={styles.grupSwitch}>
          <View style={styles.kolomTeksSwitch}>
            <Text style={styles.labelSwitch}>Tidur Minimal 5 Jam?</Text>
            <Text style={styles.subLabelSwitch}>Apakah tidur malam Anda berkualitas?</Text>
          </View>
          <Switch
            value={cukupTidur}
            onValueChange={(status) => setCukupTidur(status)}
            trackColor={{ false: "#cbd5e1", true: "#fecaca" }}
            thumbColor={cukupTidur ? "#ef4444" : "#94a3b8"}
          />
        </View>

        {/* TOMBOL SUBMIT */}
        <TouchableOpacity 
          onPress={cekKelayakanSubmit} 
          style={styles.tombolSubmit}
          activeOpacity={0.8} // Tingkat kegelapan kartu saat jari menyentuh
        >
          <Text style={styles.teksTombol}>Periksa Hasil Kelayakan</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  areaAman: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  kontainer: {
    flex: 1,
    padding: 24,
  },
  labelPMI: {
    fontSize: 9,
    fontWeight: '900',
    color: '#ef4444',
    letterSpacing: 2,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 2,
  },
  subjudul: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
  grupInput: {
    marginTop: 20,
  },
  labelForm: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 6,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 13,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
  grupSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    backgroundColor: '#f8fafc',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  kolomTeksSwitch: {
    flex: 1,
    paddingRight: 10,
  },
  labelSwitch: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  subLabelSwitch: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 2,
  },
  tombolSubmit: {
    backgroundColor: '#0f172a',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginTop: 32,
  },
  teksTombol: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
```

---

## 3. Latihan Soal Mandiri
1. Tambahkan bidang `<TextInput>` baru di bawah input Usia untuk memasukkan **Berat Badan (kg)** relawan.
2. Setel agar keyboard yang muncul khusus angka (`keyboardType="numeric"`).
3. Modifikasi fungsi logika `cekKelayakanSubmit`: syarat kelayakan medis PMI mewajibkan berat badan relawan minimal **`45 kg`**. Tampilkan peringatan tidak layak jika berat badan relawan di bawah 45 kg.

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah modifikasi logika dan komponen input solusi yang benar:

```jsx
// Tambahkan state berat
const [berat, setBerat] = useState("");

// Modifikasi Logika Cek
const cekKelayakanSubmit = () => {
  if (!nama || !usia || !berat) {
    Alert.alert("Form Kosong", "Mohon isi semua formulir!");
    return;
  }

  const angkaUsia = parseInt(usia);
  const angkaBerat = parseInt(berat);

  // Tambahkan syarat berat badan >= 45
  if (angkaUsia >= 17 && angkaBerat >= 45 && cukupTidur) {
    Alert.alert("✓ LAYAK DONOR", `Halo ${nama}, silakan masuk!`);
  } else {
    Alert.alert("🚨 BELUM LAYAK", "Syarat donor: Usia >= 17 thn, Berat >= 45 kg, dan cukup tidur.");
  }
};
```

```jsx
// Tambahan Komponen Input di dalam return form kuesioner
<View style={styles.grupInput}>
  <Text style={styles.labelForm}>Berat Badan (kg)</Text>
  <TextInput
    placeholder="Contoh: 55"
    value={berat}
    onChangeText={(beratInput) => setBerat(beratInput)}
    keyboardType="numeric"
    style={styles.inputBox}
    placeholderTextColor="#94a3b8"
  />
</View>
```
*Mengapa onChangeText digunakan dibanding onChange?:* Di React Native, properti `onChangeText` langsung mengembalikan parameter berupa teks string yang diketik (misal `"Budi"`), sehingga kita tinggal me-passingnya langsung ke state `setNama(teks)`. Sedangkan properti `onChange` mengembalikan objek event JavaScript kompleks (`e.target.value` seperti di web) yang tidak efisien diolah di HP.
*Apa fungsi Alert.alert()?:* Berfungsi memicu kotak pop-up notifikasi darurat bawaan sistem operasi HP (Android Dialog / iOS Alert) secara native, memberikan getaran visual peringatan yang serasi dengan UI ponsel pengguna.
