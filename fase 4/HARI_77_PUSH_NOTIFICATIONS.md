# Hari 77: Push Notifications Lokal dengan `expo-notifications`
## Memicu Notifikasi Pengingat Jadwal Donor Darah Kembali di HP Pengguna

Selamat datang di Hari 77! Hari ini kita akan mempelajari cara membunyikan **Notifikasi Alarm HP (Push Notification)** menggunakan pustaka **`expo-notifications`**.

Di sistem PMI, seorang relawan hanya boleh mendonorkan darahnya kembali minimal **60 hari** setelah donor terakhir agar kondisi fisiknya tetap sehat. Kita akan belajar cara menjadwalkan notifikasi alarm pengingat lokal langsung di HP relawan untuk membunyikan alarm otomatis saat masa 60 hari tersebut sudah terpenuhi.

---

## 1. Konsep Notifikasi Lokal (Local Notifications)

### 💡 Analogi Dunia Nyata: "Menyetel Jam Beker Alarm di Atas Meja Tidur"
*   **Push Notification Server (Remote)**: Seperti petugas call center PMI Lampung yang menelpon nomor HP Anda satu per satu dari kantor pusat untuk mengabarkan berita. (Butuh internet dan server pengirim).
*   **Local Notification (Jam Beker Mekanis)**: Seperti Anda memutar sekrup jam beker fisik di samping tempat tidur Anda sendiri untuk berdering besok pagi pukul 06.00. Anda tidak butuh pulsa telepon ataupun koneksi internet agar jam tersebut bisa berbunyi. Anda hanya menyetel instruksi alarm di dalam fisik jam itu sendiri.

Notifikasi lokal dijadwalkan langsung oleh kode aplikasi di dalam memori sistem operasi HP pengguna secara mandiri.

---

## 2. Pemasangan Pustaka Notifikasi Expo
Ketik di terminal proyek mobile Anda:
```bash
npx expo install expo-notifications
```

---

## 3. Studi Kasus PMI: Pengingat Donor Darah Kembali (Masa Tunggu 60 Hari)

Kita akan membuat tombol "Jadwalkan Pengingat" yang ketika diklik akan memesan satu alarm notifikasi lokal di HP yang akan berdering otomatis 5 detik kemudian (sebagai simulasi uji coba).

### Kode Contoh Lengkap:

```jsx
// app/pengingat.js
import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import * as Notifications from 'expo-notifications'; // Pustaka Notifikasi
import { BellRing } from 'lucide-react-native';

// Pengaturan bagaimana HP menyikapi notifikasi saat aplikasi sedang terbuka di layar depan
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true, // Memunculkan banner pop-up di atas layar
    shouldPlaySound: true, // Membunyikan suara alarm HP
    shouldSetBadge: false, // Menampilkan angka merah di icon aplikasi
  }),
});

export default function PengingatDonor() {
  
  // Meminta izin notifikasi HP saat halaman pertama kali dibuka
  useEffect(() => {
    const dapatkanIzinNotif = async () => {
      const { status: izinAda } = await Notifications.getPermissionsAsync();
      if (izinAda !== 'granted') {
        // Minta izin ke user jika belum disetujui
        await Notifications.requestPermissionsAsync();
      }
    };
    dapatkanIzinNotif();
  }, []);

  const jadwalkanAlarmUjiCoba = async () => {
    try {
      // 1. Pesan antrean alarm ke sistem operasi HP
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "🔴 Waktunya Donor Kembali!",
          body: "Halo Relawan, masa tunggu 60 hari Anda sudah selesai. Tubuh Anda sudah siap menyelamatkan nyawa kembali!",
          data: { halamanTujuan: '/tabs/event' }, // Data rahasia yang dibawa notifikasi
        },
        // Pemicu alarm: berdering setelah 5 detik berlalu
        trigger: { seconds: 5 }, 
      });

      Alert.alert(
        "Alarm Dipesan",
        "Alarm pengingat berhasil dijadwalkan di sistem HP! Keluar dari aplikasi sekarang dan tunggu selama 5 detik."
      );
    } catch (err) {
      console.error(err);
      Alert.alert("Gagal", "Tidak dapat menjadwalkan notifikasi.");
    }
  };

  return (
    <SafeAreaView style={styles.area}>
      <View style={styles.kontainer}>
        <Text style={styles.judul}>Pengingat Siklus Donor</Text>
        <Text style={styles.deskripsi}>
          Sistem UDD mewajibkan masa istirahat sel darah merah selama 60 hari sebelum Anda diizinkan mendonor kembali.
        </Text>

        <TouchableOpacity 
          style={styles.tombol}
          onPress={jadwalkanAlarmUjiCoba}
        >
          <BellRing color="#ffffff" size={16} />
          <Text style={styles.teksTombol}>Jadwalkan Pengingat (Tes 5 Detik)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  area: { flex: 1, backgroundColor: '#ffffff' },
  kontainer: { padding: 24, alignItems: 'center', justifyContent: 'center', flex: 1 },
  judul: { fontSize: 16, fontWeight: 'bold', color: '#1e293b', marginTop: 12 },
  deskripsi: { fontSize: 11, color: '#64748b', textAlign: 'center', marginTop: 6, marginBottom: 32, lineHeight: 16 },
  tombol: {
    backgroundColor: '#dc2626',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 14,
  },
  teksTombol: { color: '#ffffff', fontWeight: 'bold', fontSize: 12 }
});
```

---

## 4. Latihan Soal Mandiri
1. Analisis parameter objek `trigger: { seconds: 5 }` pada kode di atas.
2. Di aplikasi DonorKu riil, masa tunggu donor kembali adalah **60 hari**.
3. Hitunglah berapa total jumlah detik yang harus ditulis di dalam properti `seconds` jika kita ingin menyetel alarm tersebut berdering tepat setelah 60 hari ke depan. Tunjukkan cara perhitungannya.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Rumus Perhitungan Detik (60 Hari):
1.  **1 Menit** = 60 detik.
2.  **1 Jam** = 60 menit $\times$ 60 detik = 3.600 detik.
3.  **1 Hari** = 24 jam $\times$ 3.600 detik = 86.400 detik.
4.  **60 Hari** = 60 hari $\times$ 86.400 detik = **`5.184.000` detik**.

### Contoh Penulisan Kode Riil:
```javascript
// Menjadwalkan pengingat riil 60 hari ke depan
await Notifications.scheduleNotificationAsync({
  content: {
    title: "Siklus Donor Darah Terpenuhi",
    body: "Tubuh Anda telah memulihkan pasokan hemoglobin dengan sempurna. Ayo donor lagi!",
  },
  // Pemicu: 5.184.000 detik (Setara dengan 60 hari)
  trigger: { seconds: 5184000 }, 
});
```
*Mengapa setNotificationHandler harus dikonfigurasi?:* Di sistem operasi HP standar, jika sebuah aplikasi sedang aktif terbuka di layar depan (in foreground) dan ada notifikasi masuk dari aplikasi itu sendiri, HP akan membungkam notifikasi tersebut secara default agar tidak mengganggu pandangan mata user. Dengan mengatur `shouldShowAlert: true` di handler, kita memaksa HP memunculkan banner pop-up notifikasi meskipun relawan sedang aktif menatap layar aplikasi DonorKu.
*Bagaimana notifikasi berdering jika HP dalam keadaan terkunci/mati?:* Notifikasi lokal yang sudah dijadwalkan telah diserahkan dan dicatat ke dalam database penjadwalan kernel sistem operasi HP (iOS Daemon / Android AlarmManager). Meskipun aplikasi Anda ditutup total atau HP dikunci di dalam kantong celana, sistem operasi HP akan tetap membunyikan ringtone alarm tersebut secara mandiri dan akurat saat waktunya tiba.
