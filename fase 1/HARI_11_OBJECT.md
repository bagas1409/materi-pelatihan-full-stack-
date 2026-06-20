# Hari 11: Object di JS - Properti, Metode & Nested Object
## Studi Kasus: Representasi Struktur Data Pasien & Pendonor Darah

Selamat datang di Hari 11! Hari ini kita akan belajar tentang **Object** (Objek). Objek memungkinkan kita mengelompokkan banyak data dan properti berbeda yang dimiliki oleh satu entitas tunggal (misalnya: data profil lengkap satu orang pendonor).

---

## 1. Anatomi Objek
Objek ditulis menggunakan tanda kurung kurawal `{ ... }` dengan format penulisan berpasangan **`kunci: nilai`** (*key-value pair*):
* **Properti**: Nilai berupa string, angka, atau boolean yang merepresentasikan ciri-ciri objek.
* **Metode (Method)**: Fungsi yang dimasukkan ke dalam objek untuk melakukan tindakan tertentu yang berkaitan dengan objek tersebut.
* **Nested Object (Objek Bersarang)**: Nilai properti di dalam objek yang juga merupakan objek lain (misal: alamat memiliki jalan, RT, RW, kecamatan).

---

## 2. Studi Kasus PMI: Data Kartu Anggota Pendonor
Kita akan merepresentasikan kartu keanggotaan pendonor darah yang berisi data pribadi, riwayat donor terakhir, alamat tinggal, serta fungsi penghitung sisa hari untuk boleh donor kembali.

### Kode Contoh:
```javascript
const pendonor = {
    // Properti Dasar
    id: "DON-0897",
    nama: "Budi Santoso",
    golonganDarah: "AB",
    usia: 28,
    beratBadan: 65,

    // Nested Object (Objek Bersarang)
    alamat: {
        jalan: "Jl. Melati No. 12",
        kecamatan: "Pringsewu Barat",
        kabupaten: "Pringsewu"
    },

    // Array di dalam Objek
    riwayatTanggalDonor: ["2026-01-10", "2026-03-15"],

    // Metode (Method) Objek
    sapaPetugas: function() {
        console.log(`Halo, nama saya ${this.nama}. Saya siap mendonorkan darah.`);
    }
};

// 1. Mengakses data objek (menggunakan tanda titik '.')
console.log("=== KARTU DIGITAL PENDONOR ===");
console.log("ID Anggota:", pendonor.id);
console.log("Nama Lengkap:", pendonor.nama);
console.log("Golongan Darah:", pendonor.golonganDarah);

// 2. Mengakses nested object
console.log("Alamat Kabupaten:", pendonor.alamat.kabupaten);

// 3. Mengakses data array dalam objek
console.log("Donor Terakhir:", pendonor.riwayatTanggalDonor[pendonor.riwayatTanggalDonor.length - 1]);

// 4. Memanggil metode di dalam objek
pendonor.sapaPetugas();
```

---

## 3. Latihan Soal
1. Buatlah sebuah objek bernama `permintaanDarah`.
2. Berikan properti:
   * `idPermintaan` dengan nilai `"REQ-101"`
   * `namaRumahSakit` dengan nilai `"RS Swasta Graha"`
   * `detail` yang merupakan **Nested Object** berisi:
     * `golongan` dengan nilai `"A"`
     * `jumlahKantong` dengan nilai `5`
3. Berikan metode bernama `tampilkanStatus` yang mencetak pesan: **"RS [namaRumahSakit] meminta [jumlahKantong] kantong golongan [golongan]"** ke console menggunakan kata kunci `this`.
4. Panggil metode `tampilkanStatus` tersebut.

---

## 4. Kunci Jawaban Soal
```javascript
const permintaanDarah = {
    idPermintaan: "REQ-101",
    namaRumahSakit: "RS Swasta Graha",
    detail: {
        golongan: "A",
        jumlahKantong: 5
    },
    tampilkanStatus: function() {
        console.log(`${this.namaRumahSakit} meminta ${this.detail.jumlahKantong} kantong golongan ${this.detail.golongan}.`);
    }
};

// Memanggil metode objek
permintaanDarah.tampilkanStatus();
// Output: RS Swasta Graha meminta 5 kantong golongan A.
```
