# Hari 70: Pembuatan Komponen Kartu Profil & Integrasi Logout
## Merancang Tampilan Profil Pendonor Serta Sesi Penghapusan Token di HP

Selamat datang di Hari 70! Hari ini kita mencapai pertengahan **Fase 4 (Hari 70/80)**. 

Kita akan merancang **Halaman Profil Pendonor** yang elegan menggunakan Tailwind/NativeWind, menampilkan rekam data relawan secara dinamis dari brankas `SecureStore` yang kita buat kemarin, serta menyediakan tombol **Logout** untuk menghapus sesi dan mengembalikan pengguna ke layar login.

---

## 1. Alur Logika Sesi Dinamis Halaman Profil
Saat halaman profil dibuka:
1.  Aplikasi membaca data dari `bacaSesiMobile()` di dalam `useEffect`.
2.  Jika data user ada, data tersebut diisi ke state lokal untuk digambar di layar.
3.  Jika tombol logout diketuk, panggil `hapusSesiMobile()` lalu gunakan `router.replace('/login')` untuk melompat keluar rute menu.

*Catatan Navigasi:* Kita menggunakan `router.replace` (bukan `router.push`) agar setelah logout, pengguna **tidak bisa menekan tombol back HP** untuk kembali ke halaman profil (menjamin keamanan sistem).

---

## 2. Studi Kasus PMI: Halaman Profil Pendonor Premium

### Kode Contoh Lengkap:

```jsx
// app/(tabs)/profil.js
import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { bacaSesiMobile, hapusSesiMobile } from '../../services/authStorage';
import { LogOut, UserCheck, ShieldAlert, Award } from 'lucide-react-native';

export default function TabProfil() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  // 1. Ambil data profil dari brankas HP saat masuk halaman
  useEffect(() => {
    const ambilSesi = async () => {
      const sesi = await bacaSesiMobile();
      if (sesi.user) {
        setUser(sesi.user);
      } else {
        // Jika tidak ada token login, paksa keluar ke halaman login
        router.replace('/login');
      }
    };
    ambilSesi();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      "Konfirmasi Keluar",
      "Apakah Anda yakin ingin mengakhiri sesi login di HP ini?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Ya, Keluar", 
          style: "destructive",
          onPress: async () => {
            // Hapus sesi di SecureStore
            await hapusSesiMobile();
            // Arahkan ke halaman login (menghapus riwayat tumpukan stack navigasi)
            router.replace('/login');
          }
        }
      ]
    );
  };

  if (!user) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <Text className="text-xs text-slate-400 italic">Membuka profil...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="p-6 space-y-6">
        
        {/* KARTU PROFIL PREMIUM */}
        <View className="bg-slate-900 rounded-3xl p-6 shadow-md relative overflow-hidden">
          {/* Lencana Golongan Darah */}
          <View className="absolute -top-3 -right-3 bg-red-600 w-24 h-24 rounded-full items-center justify-center rotate-12 opacity-85">
            <Text className="text-white font-black text-2xl pt-2 pl-2">O</Text>
          </View>

          <View className="space-y-1">
            <View className="flex-row items-center gap-1">
              <Text className="text-[9px] font-black text-red-500 uppercase tracking-widest">PENDONOR SIAGA</Text>
              <Award className="w-3.5 h-3.5 text-red-500" />
            </View>
            <Text className="text-xl font-black text-white">{user.nama || "Relawan UDD"}</Text>
            <Text className="text-[10px] text-slate-400 font-mono mt-1">{user.email}</Text>
          </View>

          {/* TOTAL DONASI */}
          <View className="flex-row justify-between items-center border-t border-slate-800 pt-4 mt-6">
            <View>
              <Text className="text-[10px] text-slate-500 font-bold uppercase">Sumbangsih Darah</Text>
              <Text className="text-sm font-black text-slate-200 mt-1">12 Kali Donor</Text>
            </View>
            <View className="bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700/50">
              <Text className="text-[10px] font-black text-emerald-500">✓ LOLOS ANTRIAN</Text>
            </View>
          </View>
        </View>

        {/* MENU SETTING LIST */}
        <View className="bg-white border border-slate-200 rounded-3xl p-4 space-y-2">
          
          {/* Item 1: Hubungi Call Center */}
          <TouchableOpacity className="flex-row items-center gap-3 p-3 hover:bg-slate-50 rounded-2xl">
            <UserCheck className="w-5 h-5 text-slate-400" />
            <Text className="text-xs font-bold text-slate-700">Verifikasi Kartu Fisik</Text>
          </TouchableOpacity>

          {/* Item 2: Syarat Keamanan */}
          <TouchableOpacity className="flex-row items-center gap-3 p-3 hover:bg-slate-50 rounded-2xl">
            <ShieldAlert className="w-5 h-5 text-slate-400" />
            <Text className="text-xs font-bold text-slate-700">Kebijakan Privasi Medis</Text>
          </TouchableOpacity>

        </View>

        {/* TOMBOL LOGOUT */}
        <TouchableOpacity 
          onPress={handleLogout}
          className="w-full flex-row items-center justify-center gap-2 bg-red-50 active:bg-red-100 border border-red-200 py-3.5 rounded-2xl mt-4"
        >
          <LogOut className="w-4 h-4 text-red-600" />
          <Text className="text-red-600 text-xs font-black">Keluar Dari Aplikasi</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}
```

---

## 3. Latihan Soal Mandiri
1. Analisis penggunaan pop-up `Alert.alert` pada fungsi `handleLogout` di atas.
2. Tambahkan opsi tombol ketiga di dalam array Alert bernama `"Tanya Petugas"` yang jika diklik akan memicu alert kedua bertuliskan: *"Silakan kunjungi loket informasi UDD untuk bantuan akun."*

---

## 4. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode modifikasi pop-up `Alert.alert` solusi yang benar:

```javascript
const handleLogout = () => {
  Alert.alert(
    "Konfirmasi Keluar",
    "Apakah Anda yakin ingin mengakhiri sesi login di HP ini?",
    [
      // Tombol 1: Batal
      { text: "Batal", style: "cancel" },
      
      // Tombol 2: Tanya Petugas (Tambahan Latihan)
      { 
        text: "Tanya Petugas", 
        onPress: () => Alert.alert("Bantuan", "Silakan kunjungi loket informasi UDD untuk bantuan akun.") 
      },
      
      // Tombol 3: Keluar Destructive
      { 
        text: "Ya, Keluar", 
        style: "destructive",
        onPress: async () => {
          await hapusSesiMobile();
          router.replace('/login');
        }
      }
    ]
  );
};
```
*Mengapa router.replace() digunakan dibanding router.push() saat logout?:* Jika menggunakan `router.push('/login')`, rute halaman profil lama Anda sebenarnya tidak dihapus dari tumpukan memori stack HP, melainkan hanya tertutup di bawah halaman login. Jika user menekan tombol back fisik HP, dia akan kembali masuk ke halaman profil rahasia tanpa memasukkan password lagi. Fungsi `replace` bertugas menghapus seluruh tumpukan lama sehingga aplikasi benar-benar steril dan aman dari kebocoran sesi.
*Apa fungsi opsi destructive pada tombol Alert?:* Opsi `style: "destructive"` memberi sinyal ke sistem operasi iOS/Android untuk merender teks tombol tersebut dengan warna merah menyala, menandakan bahwa aksi tersebut mengandung konsekuensi penghapusan data atau tindakan permanen yang serius bagi keamanan akun.
