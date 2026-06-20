# Hari 74.1: Integrasi Deep Linking & URL Schemes
## Bagaimana Aplikasi HP DonorKu Terbuka Otomatis Saat Tautan WhatsApp Diklik Pengguna

Selamat datang di Hari 74.1! Ini adalah materi tambahan penting untuk menguasai komunikasi antar aplikasi di dalam sistem operasi mobile.

Di Hari 74, kita belajar cara menggunakan Linking API untuk menyuruh HP membuka Google Maps. Sekarang kita balik logikanya: *Bagaimana jika ada instansi luar (seperti chat broadcast WhatsApp atau QR Code poster PMI) ingin mengirimkan tautan link yang jika diklik di HP langsung meluncurkan aplikasi DonorKu dan membuka halaman detail event donor tertentu secara otomatis?* Solusinya adalah menggunakan **Deep Linking** (Tautan Mendalam) dan **Custom URL Schemes**.

---

## 1. Apa itu Deep Linking?

### 💡 Analogi Dunia Nyata: "Jalur Pintu Rahasia Khusus Anggota"
Bayangkan gedung PMI memiliki pintu gerbang depan utama (Ikon aplikasi di layar HP).
*   **Akses Biasa**: Pengunjung mengetuk pintu depan, masuk ke ruang tamu (Beranda), lalu berjalan menyusuri lorong mencari ruang donor darah.
*   **Deep Linking (Pintu Portal Langsung)**: Adalah pintu lift darurat khusus yang dipasang di luar pagar gedung. Pengunjung membacakan mantra rahasia: **`donorku://event/12`**.
*   Sistem pintu otomatis mendengar mantra tersebut, langsung membuka portal lift, dan menaruh pengunjung tersebut tepat di depan pintu **Ruang Event Nomor 12** dalam 1 detik tanpa perlu melewati meja beranda depan.

---

## 2. Cara Kerja Custom URL Schemes
Di HP, setiap aplikasi bisa mendaftarkan kata sandi protokol unik ke sistem operasi.
*   Instagram mendaftarkan: `instagram://`
*   WhatsApp mendaftarkan: `whatsapp://`
*   DonorKu mendaftarkan: `donorku://`

Ketika OS HP membaca tautan berawalan `donorku://`, OS langsung tahu bahwa rute tersebut harus diserahkan kepada aplikasi DonorKu untuk dieksekusi.

---

## 3. Konfigurasi Custom URL Scheme di `app.json`

Buka berkas `app.json` Anda. Tambahkan parameter **`scheme`** di dalam objek `expo` utama:

```json
{
  "expo": {
    "name": "DonorKu",
    "slug": "donorku-mobile",
    "scheme": "donorku", // Mendaftarkan protokol donorku:// di sistem Android & iOS
    "ios": {
      "bundleIdentifier": "com.pmilampung.donorku"
    },
    "android": {
      "package": "com.pmilampung.donorku"
    }
  }
}
```

Setelah ditambahkan, aplikasi Anda kini siap menerima instruksi URL masuk dari luar.

---

## 4. Studi Kasus Kode: Menangkap Tautan Masuk di React Native

Kita bisa menggunakan hook **`useURL`** bawaan Expo Linking untuk mendeteksi alamat rahasia apa yang dikirim dari WhatsApp, lalu mengalihkan rute halaman menggunakan router.

```jsx
// app/index.js (Layar Beranda Utama)
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import * as Linking from 'expo-linking'; // Impor modul Linking Expo
import { useRouter } from 'expo-router';

export default function BerandaUtama() {
  const urlMasuk = Linking.useURL(); // Sensor pemantau tautan masuk
  const router = useRouter();

  useEffect(() => {
    if (urlMasuk) {
      // 1. Bongkar struktur URL masuk
      const objekUrl = Linking.parse(urlMasuk);
      console.log("Alamat Path Terdeteksi:", objekUrl.path); // Contoh: "event/88"

      // 2. Jika path mengarah ke detail event, paksa lompat halaman
      if (objekUrl.path && objekUrl.path.startsWith("event/")) {
        router.push(`/${objekUrl.path}`);
      }
    }
  }, [urlMasuk]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 14, fontWeight: 'bold' }}>Halaman Beranda Utama DonorKu</Text>
    </View>
  );
}
```

### Cara Pengujian di Emulator (Terminal):
Ketik perintah ini di terminal komputer Anda untuk mensimulasikan ketukan tautan luar:
```bash
npx uri-scheme open donorku://event/88 --android
```
Aplikasi DonorKu di emulator Android Anda akan langsung menyala sendiri dan melompat membuka layar `/event/88` secara otomatis!

---

## 5. Latihan Soal Mandiri
1. Analisis konfigurasi `"scheme": "donorku"` di file `app.json` di atas.
2. Apa yang akan terjadi jika Anda menaruh nama skema yang pasaran/umum seperti `"app"` atau `"pmi"`? Jelaskan bahaya bentrokan aplikasi (*URL Scheme Hijacking*) bagi HP pengguna.

---

## 6. Kunci Jawaban Soal & Penjelasan

### Jawaban Dampak Skema Pasaran:
1.  **Bentrokan Aplikasi (App Collisions)**: Jika Anda menggunakan skema yang terlalu umum seperti `pmi://` atau `app://`, dan ada aplikasi lain di HP pengguna yang menggunakan skema yang sama (misal aplikasi PMI Jawa Tengah memakai `pmi://` juga), sistem operasi Android/iOS akan kebingungan memutuskan aplikasi mana yang harus dibuka saat tautan tersebut diklik.
2.  **Pop-up Pilihan OS**: HP pengguna akan terpaksa memunculkan kotak dialog pop-up yang menyebalkan: *"Buka dengan aplikasi yang mana? (DonorKu Lampung / PMI Jateng)"*, merusak kelancaran pengalaman pengguna.
3.  **URL Scheme Hijacking (Pembajakan)**: Hacker jahat bisa membuat aplikasi palsu dengan mendaftarkan skema yang sama untuk mencuri data parameter sensitif (seperti token login) yang dikirim lewat URL.
4.  **Aturan Penulisan Terbaik**: Gunakan nama skema yang unik dan terikat dengan identitas organisasi Anda (contoh: `donorkupmilampung://` atau `donorku-pmi://`) untuk memastikan kelancaran jalan pintas navigasi.
