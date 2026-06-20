# Hari 15: Penanganan Error & Asynchronous JS (Async/Await)
## Belajar Menghubungi Dunia Luar & Mengantisipasi Kegagalan Koneksi

Selamat datang di Hari 15! Hari ini adalah hari terakhir di **Fase 1 (Dasar Pemrograman & Web)**. Kita akan mempelajari konsep paling krusial ketika aplikasi kita mulai terhubung ke internet: **Asynchronous JS (async/await)** dan **Penanganan Error (try-catch)**.

Kedua konsep ini wajib dipahami agar web Admin Panel PMI atau aplikasi mobile DonorKu Anda tidak mengalami hang, macet, atau mati mendadak (*crash*) saat koneksi internet terganggu.

---

## 1. Apa itu Asynchronous (Asinkron)?

### 💡 Analogi Dunia Nyata: "Pesan Kopi di Kasir Starbuck"
Bayangkan Anda memesan kopi di kafe.
* **Skenario A (Synchronous / Sinkron)**: Setelah membayar, Anda dipaksa berdiri di depan kasir. Kasir tidak boleh melayani orang lain, dan Anda tidak boleh pergi ke mana-mana sampai kopi selesai diracik. Antrean di belakang Anda macet total selama 5 menit. (Ini sangat buruk!).
* **Skenario B (Asynchronous / Asinkron)**: Setelah membayar, kasir memberikan Anda **Alarm Getar (Promise)**. Anda bebas pergi duduk, membaca buku, atau bermain HP. Ketika kopi selesai diracik, alarm Anda bergetar (`Resolve`). Anda pun maju mengambil kopi. Antrean kasir tetap lancar!

Di JavaScript, kegiatan mengambil data ke server (API) membutuhkan waktu (misalnya 2 detik). Kita menggunakan **Asynchronous** agar layar web tidak membeku selagi menunggu data tersebut datang.

Kita menggunakan kata kunci:
* **`async`**: Dipasang di depan fungsi untuk menandakan bahwa fungsi ini berisi proses menunggu data dari luar.
* **`await`**: Meminta komputer untuk: *"Tolong tunggu proses di baris ini selesai tanpa membekukan layar, jika sudah selesai, masukkan hasilnya ke variabel."*

---

## 2. Penanganan Error dengan `try-catch`

### 💡 Analogi Dunia Nyata: "Membawa Payung Sebelum Hujan"
Bayangkan Anda ingin melakukan perjalanan mengirim kantong darah menggunakan motor. 
* Anda membungkus perjalanan Anda di dalam rencana: **"Coba jalan lewat rute biasa" (`try`)**.
* Tapi Anda tahu, di tengah jalan motor Anda bisa saja bocor ban atau terjadi hujan badai.
* Maka, Anda menyiapkan rencana cadangan di kantong jas hujan Anda: **"Jika terjadi bencana, panggil mobil derek" (`catch`)**.

Di dalam pemrograman, jika server internet mendadak mati, database error, atau kabel LAN terputus, program Anda akan mengalami *fatal crash*. Untuk mencegahnya, kita bungkus kode rawan tersebut di dalam blok `try` dan menyiapkan tindakan penyelamatan di dalam blok `catch`.

---

## 3. Studi Kasus Baru: Pengiriman Laporan Darurat CITO ke Server Pusat

Mari kita simulasikan pengiriman laporan permintaan darah darurat (CITO) dari Admin Panel Rumah Sakit Swasta menuju Server Pusat PMI menggunakan jeda waktu tunggu (delay) selama `2 detik`.

### Kode Lengkap & Penjelasan Baris-per-Baris:

```javascript
// 1. Fungsi Simulasi Pengiriman ke Server Pusat menggunakan Promise
const kirimLaporanCitoKeServer = (dataLaporan) => {
    return new Promise((resolve, reject) => {
        // Kita simulasikan kondisi jaringan internet (ganti ke false untuk menguji error)
        const koneksiInternetLancar = true;

        console.log("Menghubungkan ke secure server UDD pusat...");
        
        // setTimeout digunakan untuk membuat jeda tunggu selama 2 detik (2000 milidetik)
        setTimeout(() => {
            if (koneksiInternetLancar) {
                // resolve dipanggil jika proses sukses
                resolve(`SUKSES: Laporan CITO ID ${dataLaporan.id} diterima Server Pusat.`);
            } else {
                // reject dipanggil jika terjadi gangguan koneksi
                reject("TIMEOUT: Gagal mengirim data. Server pusat tidak merespon.");
            }
        }, 2000);
    });
};

// 2. Fungsi Utama Asinkron untuk memproses tombol klik kirim laporan
const prosesKlikKirimLaporan = async () => {
    console.log("=== MEMULAI PENGIRIMAN LAPORAN DARURAT CITO ===");

    // Data laporan yang akan dikirim
    const dataCito = { id: "CITO-911", golDarah: "AB", jumlah: 5 };

    try {
        // AWAIT: Mencegah baris di bawahnya dieksekusi sebelum kirimLaporanCitoKeServer selesai
        const hasilResponse = await kirimLaporanCitoKeServer(dataCito);
        
        // Baris ini hanya berjalan jika resolve dipanggil (koneksi internet lancar)
        console.log("\nKoneksi Berhasil!");
        console.log("Respon Server:", hasilResponse);

    } catch (gagal) {
        // Blok ini otomatis dijalankan jika reject dipanggil (koneksi internet mati)
        console.log("\n⚠️ GANGGUAN DETEKSI KONEKSI!");
        console.log("Pesan Kesalahan:", gagal);
        console.log("Tindakan Cadangan: Menyimpan antrean CITO secara lokal di memori HP sementara...");
    } finally {
        // Akhir dari proses, apapun hasilnya (sukses/gagal) baris ini akan selalu berjalan
        console.log("\n=== PROSES PENGIRIMAN SELESAI ===");
    }
};

// Menjalankan fungsi utama
prosesKlikKirimLaporan();
```

---

## 4. Latihan Soal Mandiri

Anda ditugaskan membuat sistem pengecekan sensor suhu kulkas darah otomatis.

1. Buatlah fungsi `cekSensorSuhu` yang mengembalikan sebuah `Promise`.
2. Di dalam Promise tersebut, pasang jeda waktu tunggu (delay) selama `1 detik` (`1000` ms).
3. Jika variabel `sensorRusak = true` (dideklarasikan sebelumnya), panggil `reject("Sensor Error: Data suhu tidak terbaca!")`.
4. Jika `sensorRusak = false`, panggil `resolve("Suhu normal: 4.5°C")`.
5. Buatlah fungsi utama asinkron `eksekusiPengecekan` menggunakan kata kunci `async`.
6. Di dalamnya, panggil `cekSensorSuhu` dibungkus dengan konstruksi `try-catch` agar program tidak mati jika sensor mendadak rusak.
7. Jalankan fungsi `eksekusiPengecekan()` dan uji hasilnya dengan mengganti status `sensorRusak` (`true` / `false`).

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```javascript
// Langkah 1: Fungsi yang mengembalikan Promise dengan delay
const cekSensorSuhu = (sensorRusak) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (sensorRusak) {
                reject("Sensor Error: Data suhu tidak terbaca!");
            } else {
                resolve("Suhu normal: 4.5°C");
            }
        }, 1000); // delay 1 detik
    });
};

// Langkah 2: Fungsi asinkron pengeksekusi dengan try-catch
const eksekusiPengecekan = async () => {
    console.log("Menghubungi modul sensor kulkas...");

    // Menguji kondisi sensor rusak (silakan ubah ke false untuk tes sukses)
    const statusSensorRusak = true;

    try {
        const dataSuhu = await cekSensorSuhu(statusSensorRusak);
        console.log("Status:", dataSuhu);
    } catch (kesalahan) {
        console.log("PERINGATAN GAGAL BACA:");
        console.log(kesalahan);
    } finally {
        console.log("Pengecekan sensor ditutup.");
    }
};

// Langkah 3: Jalankan
eksekusiPengecekan();

// Hasil Output (jika statusSensorRusak = true):
// Menghubungi modul sensor kulkas...
// (Menunggu 1 detik...)
// PERINGATAN GAGAL BACA:
// Sensor Error: Data suhu tidak terbaca!
// Pengecekan sensor ditutup.
```
*Mengapa program tidak langsung crash saat sensor rusak?* Karena kita membungkus baris `await cekSensorSuhu(...)` di dalam blok `try`. Begitu sensor menolak (`reject`), kendali kode langsung melompat ke blok `catch` secara aman.
*Dari mana angka delay diperoleh?* Dari fungsi `setTimeout` dengan durasi 1000 milidetik (1 detik).
