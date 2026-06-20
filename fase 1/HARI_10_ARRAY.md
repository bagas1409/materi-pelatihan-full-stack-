# Hari 10: Array di JS - Manipulasi Elemen & Pencarian
## Studi Kasus: Mengelola Antrean Golongan Darah & Operasi Logistik

Selamat datang di Hari 10! Hari ini kita akan belajar memanipulasi **Array** (daftar berurutan). Kita akan belajar cara menambahkan data baru ke dalam daftar, menghapus data, dan mencari posisi data di dalam array.

---

## 1. Fungsi Utama Manipulasi Array
Berikut adalah metode bawaan JavaScript yang sering digunakan dalam dunia kerja nyata:
* **`.push(item)`**: Menambahkan data baru di **ujung paling belakang** antrean array.
* **`.pop()`**: Menghapus data di **ujung paling belakang** array.
* **`.unshift(item)`**: Menambahkan data baru di **ujung paling depan** (prioritas pertama).
* **`.shift()`**: Menghapus/mengeluarkan data di **ujung paling depan** (menirukan sistem antrean keluar).
* **`.indexOf(item)`**: Mencari nomor urutan (indeks) dari suatu data di dalam array. Dimulai dari angka `0`. Mengembalikan `-1` jika data tidak ditemukan.

---

## 2. Studi Kasus PMI: Logistik Masuk-Keluar Kulkas Darah
Bayangkan kita mengelola kulkas penyimpanan. Ketika kantong darah baru diproduksi, ia masuk ke daftar antrean. Ketika rumah sakit swasta meminta darah, kantong terdepan dikeluarkan.

### Kode Contoh:
```javascript
// Antrean awal golongan darah O yang siap didistribusikan
let antreanKulkasO = ["Kantong-O-01", "Kantong-O-02", "Kantong-O-03"];
console.log("Stok Awal Kulkas O:", antreanKulkasO);

// 1. Ada donor baru bergolongan darah O sukses diproses
antreanKulkasO.push("Kantong-O-04"); // Masuk di antrean belakang
console.log("Setelah Donor Baru Masuk (Push):", antreanKulkasO);

// 2. Rumah sakit A meminta 1 kantong darah O (First-In, First-Out)
// Kita keluarkan kantong pertama/terdepan dari kulkas menggunakan .shift()
const kantongDisalurkan = antreanKulkasO.shift();
console.log("Kantong yang disalurkan:", kantongDisalurkan);
console.log("Sisa antrean di kulkas sekarang (Shift):", antreanKulkasO);

// 3. Mencari di posisi indeks mana kantong "Kantong-O-03" berada
const posisiIndex = antreanKulkasO.indexOf("Kantong-O-03");
console.log("Posisi 'Kantong-O-03' ada di indeks ke-:", posisiIndex); // Hasil: 1 (karena "Kantong-O-02" sekarang indeks 0)
```

---

## 3. Latihan Soal
Terdapat array daftar rumah sakit rekanan PMI: `["RS Medika", "RS Mitra", "RS Urip"]`.
1. Buat variabel array bernama `daftarRS` dengan isi tersebut.
2. Tambahkan rumah sakit baru bernama `"RS Pertamina"` ke antrean paling belakang menggunakan fungsi `.push()`.
3. Keluarkan rumah sakit pertama dari daftar karena sudah selesai dilayani menggunakan fungsi `.shift()`. Simpan nama RS yang keluar di variabel `rsDilayani`.
4. Cari posisi indeks dari `"RS Mitra"` menggunakan fungsi `.indexOf()`.
5. Tampilkan isi final `daftarRS`, `rsDilayani`, dan hasil indeks `"RS Mitra"` ke console.

---

## 4. Kunci Jawaban Soal
```javascript
let daftarRS = ["RS Medika", "RS Mitra", "RS Urip"];

// Tambah RS baru di belakang
daftarRS.push("RS Pertamina");

// Keluarkan RS pertama
const rsDilayani = daftarRS.shift();

// Cari posisi RS Mitra
const indeksMitra = daftarRS.indexOf("RS Mitra");

console.log("Daftar RS tersisa:", daftarRS);
console.log("RS yang sudah dilayani:", rsDilayani);
console.log("Indeks posisi RS Mitra di daftar baru:", indeksMitra);
// Output indeksMitra: 0 (karena RS Medika sudah keluar, sehingga RS Mitra bergeser ke paling depan)
```
