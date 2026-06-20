# Pendahuluan: Membaca Kode JavaScript
## Panduan Memahami Simbol & Tanda Baca Pemrograman `()`, `{}`, `[]`, `` ` ``

Selamat datang di dunia pemrograman JavaScript! Saat pertama kali melihat kode program, mata kita seringkali bingung melihat banyaknya tanda kurung dan simbol aneh yang bertebaran. 

Mengapa tiba-tiba ada `()`, lalu `{}` dan `[]`? Kapan kita harus menggunakannya?

Jangan khawatir! Panduan ini akan menjelaskan semua simbol tersebut menggunakan analogi kehidupan nyata agar Anda paham **apa fungsinya**, **kapan menulisnya**, dan **bagaimana cara membacanya**.

---

## 1. Kurung Bulat / Biasa `( )` — *Pintu Masuk & Pengelompokan*

Bayangkan kurung bulat ini seperti **corong masuk** atau **papan pengumuman syarat**.

### Kapan digunakan?
1. **Pintu Masuk Informasi ke Fungsi**: Saat membuat atau memanggil fungsi, kurung bulat digunakan untuk menaruh informasi input (parameter).
   ```javascript
   function sapaPendonor(nama) { ... } // (nama) adalah input yang masuk ke fungsi
   sapaPendonor("Budi"); // ("Budi") dikirim masuk untuk diproses
   ```
2. **Syarat Kondisi (`if`)**: Menampung kondisi logika yang ingin diperiksa komputer sebelum mengambil keputusan.
   ```javascript
   if (usia >= 17) { ... } // Komputer memeriksa syarat di dalam kurung bulat ( )
   ```
3. **Prioritas Matematika**: Sama seperti pelajaran matematika sekolah, untuk mendahulukan pertambahan sebelum perkalian.
   ```javascript
   const hasil = (2 + 3) * 4; // Pertambahan dikerjakan dulu. Hasil: 20
   ```

---

## 2. Kurung Kurawal `{ }` — *Batas Wilayah & Wadah Objek*

Kurung kurawal memiliki dua fungsi yang sangat berbeda tergantung di mana ia diletakkan:

### A. Sebagai "Batas Wilayah Kekuasaan" (Blok Kode)
Bayangkan tanda `{` adalah **pintu masuk ruangan** dan `}` adalah **pintu keluar**. Semua kode di dalam ruangan tersebut adalah satu kesatuan perintah.
* **Kapan ditulis**: Di bawah fungsi atau di bawah kondisi `if`.
* **Contoh**:
  ```javascript
  if (suhuKulkas > 6.0) {
      // Mulai wilayah perintah alarm
      console.log("ALARM NYALA!");
      kirimPesanKePetugas();
      // Akhir wilayah perintah alarm
  }
  ```

### B. Sebagai "Kardus Paket Berlabel" (Objek Data)
Digunakan untuk mengelompokkan data satu entitas yang memiliki label (properti).
* **Kapan ditulis**: Saat membuat satu paket data yang berpasangan `kunci: nilai` (*key-value*).
* **Contoh**:
  ```javascript
  const dataDarah = { golongan: "A", jumlah: 12 }; // Membaca: golongan berisi "A", jumlah berisi 12
  ```

---

## 3. Kurung Siku `[ ]` — *Laci Loker Berurutan (Array)*

Bayangkan kurung siku seperti **lemari loker penyimpanan yang laci-lacinya diberi nomor urut otomatis** dari kiri ke kanan (dimulai dari laci nomor `0`).

### Kapan digunakan?
1. **Membuat Daftar Data (Array)**: Menampung banyak data sejenis dalam satu baris daftar.
   ```javascript
   const listRS = ["RS Advent", "RS Medika", "RS Urip"]; // Membuat daftar RS
   ```
2. **Membuka Laci Nomor Tertentu**: Mengambil isi laci berdasarkan nomor indeksnya.
   ```javascript
   const rsPertama = listRS[0]; // Membuka loker nomor 0. Hasil: "RS Advent"
   ```

---

## 4. Tanda Kutip Satu/Dua `""` atau `''` vs Backtick `` ` `` — *Teks Biasa vs Surat Dinamis*

Komputer perlu membedakan mana yang merupakan **perintah kode program** dan mana yang merupakan **teks biasa (String)** untuk dibaca manusia.

1. **Tanda Kutip `"Teks"` / `'Teks'** (Teks Mati/Statis)
   * Digunakan untuk teks biasa yang tidak berubah nilainya.
   * Contoh: `const nama = "Budi";`
2. **Backtick \`Teks\` (Template String / Surat Dinamis)**
   * Tombolnya ada di sebelah kiri angka 1 pada keyboard Anda.
   * Digunakan ketika kita ingin menyelipkan variabel hidup di tengah-tengah teks menggunakan format `${nama_variabel}`.
   * Contoh:
     ```javascript
     const stok = 5;
     // Menyelipkan variabel stok di tengah teks menggunakan backtick:
     const laporan = `Sisa darah di kulkas tinggal ${stok} kantong.`; 
     ```

---

## 💡 Rangkuman Visual "Cara Membaca Kode"

Mari kita bedah satu baris kode di bawah ini:

```javascript
const UDD = {
    nama: "PMI Pringsewu",
    daftarStok: [10, 15, 20],
    cekOperasional: (hari) => {
        if (hari === "Minggu") {
            return false;
        }
        return true;
    }
};
```

* **`{`** di awal: "Saya membuat satu paket data objek UDD."
* **`nama: "PMI Pringsewu"`**: "Label `nama` diisi teks mati `"PMI Pringsewu"`."
* **`daftarStok: [`**: "Label `daftarStok` diisi lemari daftar (Array)..."
* **`10, 15, 20 ]`**: "...yang laci nomor 0 isinya 10, laci nomor 1 isinya 15, dan laci nomor 2 isinya 20."
* **`cekOperasional: (hari) => {`**: "Label `cekOperasional` berisi fungsi dengan input `hari`, yang wilayah pengerjaan kodenya dimulai dari `{`."
* **`if (hari === "Minggu") {`**: "Jika input `hari` isinya persis teks `"Minggu"`, lakukan perintah di dalam ruangan `{` selanjutnya."
* **`}`** dan **`}`** di akhir: "Tutup semua ruangan kode yang tadi sudah dibuka."
