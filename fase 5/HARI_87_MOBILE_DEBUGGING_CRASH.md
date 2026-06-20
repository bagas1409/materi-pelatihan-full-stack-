# Hari 87: Debugging & Crash Analysis di Mobile App
## Melacak Penyebab Aplikasi HP Lag atau Mati Mendadak (Force Close) di HP Relawan

Selamat datang di Hari 87! Hari ini kita akan mempelajari cara melakukan **Debugging & Crash Analysis** pada aplikasi mobile React Native kita.

Berbeda dengan website yang jika error tinggal tekan F12 untuk melihat console log, mendeteksi error di HP fisik milik relawan yang terinstal jauh di luar kota sangat menantang. Aplikasi bisa saja tiba-tiba menutup paksa (**Force Close / Crash**) atau mengalami macet layar saat melacak koordinat GPS. Kita akan mempelajari teknik membaca log console HP dan mengintip jejak error.

---

## 1. Alat Debugging Utama di React Native

### 💡 Analogi Dunia Nyata: "Dokter Membaca Grafik Sensor EKG Jantung Pasien"
Bayangkan Anda adalah dokter unit gawat darurat yang menerima pasien pingsan mendadak tanpa bisa ditanya (Aplikasi HP mati mendadak saat dibuka relawan).
*   **Expo Go Console (Stetoskop)**: Saat HP terhubung ke kabel data komputer Anda, Anda bisa mendengar detak jantung program secara real-time lewat layar terminal VS Code Anda. (Menampilkan output `console.log` dan pesan error merah).
*   **Hermes Debugger (Alat Scan Otak)**: Mesin JavaScript modern bawaan React Native bernama **Hermes** memiliki kabel sensor khusus yang bisa disambungkan ke Chrome DevTools untuk melacak penggunaan memori RAM HP secara mendalam.
*   **Sentry / Bugsnag (CCTV Rekaman Medis)**: Kamera pengawas otomatis yang dipasang di HP relawan. Jika aplikasi mati mendadak di HP relawan saat mereka berada di jalan raya, sistem CCTV ini diam-diam merekam jejak baris kode yang rusak lalu mengirimkan laporan PDF detail kesalahan tersebut ke dashboard email kita secara otomatis. (Pustaka Crash Analytics produksi).

---

## 2. Mengakses Menu Debugger Developer (Developer Menu)

Saat menguji aplikasi di emulator atau HP fisik lewat Expo Go:
*   **HP Android Fisik**: Pegang HP Anda, lalu **goyang-goyangkan HP** Anda dengan cepat (Shake Device). Menu melayang Developer Expo Go akan muncul secara native.
*   **iOS Simulator**: Tekan tombol `Control + Command + Z` pada keyboard Mac Anda.
*   **Android Emulator**: Tekan tombol `Control + M` pada keyboard Windows.

Di menu Developer ini, Anda bisa menyalakan fitur **`Show Perf Monitor`** untuk menampilkan grafik FPS (Frames Per Second) visual di pojok layar HP guna mendeteksi apakah aplikasi mengalami patah-patah gambar (lagging).

---

## 3. Studi Kasus PMI: Melacak Crash pada Halaman Radar Peta GPS

Seringkali aplikasi crash di HP relawan saat membuka tab Peta. Penyebab klasiknya adalah **mencoba mengakses sensor GPS sebelum status permohonan izin selesai diperiksa**.

### Langkah Debugging Alur Kode Rusak:

```javascript
// KODE SALAH (Bisa memicu Crash Force Close di HP tipe tertentu):
const lokasiGps = await Location.getCurrentPositionAsync({}); // CPU langsung menembak sensor
const { status } = await Location.requestForegroundPermissionsAsync(); // Baru bertanya izin
```
*Mengapa ini crash?:* Pada HP Android dengan sistem keamanan ketat, jika aplikasi menembak sensor GPS perangkat keras sebelum OS menyetujui izin akses lokasi, OS Android akan menganggap aplikasi Anda bertindak sebagai malware penyusup rahasia. Demi keamanan, OS Android akan langsung membunuh paksa proses aplikasi Anda secara sepihak (*Kill Process*), memicu layar menutup paksa kembali ke beranda HP.

### Kode Solusi Sehat:
```javascript
// KODE BENAR (Aman & Steril dari Crash):
const { status } = await Location.requestForegroundPermissionsAsync(); // 1. Tanya izin dulu
if (status === 'granted') {
  const lokasiGps = await Location.getCurrentPositionAsync({}); // 2. Setelah disetujui, baru pakai sensor
}
```

---

## 4. Latihan Soal Mandiri
1. Analisis pentingnya penempatan blok pengaman `try-catch` di sekeliling fungsi panggilan sensor hardware (seperti kamera, bluetooth, atau GPS) di aplikasi mobile.
2. Jika terjadi kegagalan hardware di HP relawan (misalnya modul GPS HP mereka rusak fisik), sebutkan baris pesan error ramah pengguna apa yang harus dimunculkan di layar HP agar mereka tidak panik mengira aplikasi kita yang rusak.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Contoh Penanganan Error Hardware yang Baik:
```javascript
const dapatkanGPS = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Akses Dibatasi", "Mohon aktifkan izin lokasi di menu pengaturan HP Anda.");
      return;
    }
    const lokasi = await Location.getCurrentPositionAsync({});
    setCoordinate(lokasi.coords);
  } catch (error) {
    // Tangkap kegagalan hardware tanpa mematikan aplikasi!
    console.warn("Sensor GPS bermasalah:", error.message);
    Alert.alert(
      "Sensor GPS Tidak Merespon",
      "Ponsel Anda gagal mendeteksi koordinat lokasi. Pastikan fitur Location/GPS di panel atas HP Anda sudah dinyalakan, atau coba buka peta di area luar ruangan."
    );
  }
};
```
*Mengapa Perf Monitor menampilkan dua jenis FPS (UI vs JS)?:*
1.  **UI FPS (User Interface)**: Mengukur kecepatan rendering visual native HP (seperti transisi animasi geser halaman). Target lancar adalah **60 FPS**.
2.  **JS FPS (JavaScript)**: Mengukur kecepatan jalannya kode logika program Node.js kita di balik layar. Jika JS FPS merosot di bawah **15 FPS**, hal itu menandakan ada fungsi perhitungan algoritma loop yang salah di kode kita yang sedang memblokir alur memori utama HP (*blocking main thread*).
