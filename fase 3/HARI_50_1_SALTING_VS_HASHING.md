# Hari 50.1: Keamanan Password - Salting vs Hashing
## Mengapa Hashing MD5 / SHA-256 Saja Tidak Aman, dan Bagaimana Bcrypt Melindungi dari Serangan Rainbow Tables

Selamat datang di Hari 50.1! Ini adalah materi tambahan penting untuk menguasai standar keamanan autentikasi modern.

Di Hari 50, kita menggunakan library **`bcrypt`** untuk menyandikan (hashing) password relawan sebelum disimpan ke database. Namun, sebagai backend developer profesional, Anda harus tahu alasan sains di balik pilihan teknologi tersebut: *Mengapa kita tidak memakai fungsi enkripsi bawaan biasa seperti MD5 atau SHA-256? Dan apa sebenarnya fungsi dari teknik "Salting" (Pemberian Garam) pada password?* Mari kita ulas tuntas.

---

## 1. Perbedaan Hashing vs Enkripsi Biasa
*   **Enkripsi (Dua Arah)**: Seperti mengunci peti harta karun dengan anak kunci. Anda bisa mengunci data menjadi kode acak, dan membukanya kembali menjadi teks asli menggunakan anak kunci yang sama (**Dekripsi**). Ini dilarang untuk password! (Jika database diretas dan hacker mencuri anak kuncinya, semua password relawan langsung terbaca).
*   **Hashing (Satu Arah)**: Seperti menghancurkan buah apel menggunakan mesin blender menjadi jus apel. Anda bisa dengan mudah membuat jus dari apel, namun mustahil merakit kembali jus tersebut menjadi buah apel yang utuh. Hashing bersifat searah dan tidak memiliki kunci dekripsi.

---

## 2. Mengapa Hashing Polos (MD5/SHA-256) Sangat Lemah?

Jika dua relawan memiliki password yang sama (contoh: `"relawanpmi123"`), fungsi hash polos seperti MD5 atau SHA-256 akan menghasilkan kode hash acak yang **persis sama**:

```
Password: "relawanpmi123" -> SHA-256 Hash: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92"
```

Hacker memanfaatkan kelemahan ini dengan membuat daftar database kamus berisi milyaran kata sandi populer beserta hasil hash-nya yang sudah dihitung sebelumnya. Database raksasa ini disebut **Rainbow Tables**. 
Jika database kita diretas, hacker cukup mencocokkan kode hash di database kita dengan tabel Rainbow tersebut, dan dalam 1 detik password asli relawan langsung ketahuan.

---

## 3. Penyelamat Keamanan: Salting (Garam Pengacak)

### 💡 Analogi Dunia Nyata: "Menaburkan Bumbu Rahasia Unik di Atas Adonan Kue"
*   **Hash Polos (Resep Kue Standar)**: Anda membuat 10 adonan kue dengan resep yang sama persis. Hasil rasa kuenya akan identik. Pencicip kue profesional bisa menebak resep rahasia Anda dengan mudah.
*   **Salting (Bumbu Unik Per Adonan)**: Sebelum memanggang kue, Anda menaburkan sejumput bumbu acak yang berbeda di atas tiap adonan:
    *   Kue Budi ditaburi parutan jahe acak.
    *   Kue Ani ditaburi bubuk kayu manis acak.
    *   Hasil rasa kedua kue tersebut sekarang menjadi sangat berbeda secara drastis, meskipun bahan dasar tepungnya sama.

Di sistem `bcrypt`, proses salting bekerja seperti ini:
1.  Bcrypt membuat string acak sepanjang 22 karakter unik yang disebut **Salt** (Garam) untuk setiap akun relawan (misal: `$2b$10$R9h/lS76392g17...`).
2.  Bcrypt menggabungkan password asli relawan dengan salt tersebut: `"relawanpmi123" + Salt`.
3.  Bcrypt meng-hashing gabungan tersebut sebanyak **1024 kali putaran** (Work Factor).
4.  Meskipun Budi dan Ani memiliki password yang sama `"relawanpmi123"`, hasil akhir hash mereka di database akan **100% berbeda total** karena garam yang dicampurkan berbeda.

---

## 4. Studi Kasus Kode: Struktur Hasil Hash Bcrypt

Saat Anda melihat isi kolom password relawan di database hasil hash bcrypt:

```
$2b$10$R9hKvlSop2g17GwQ2YpxOe1aXn6P.G7u4Yd8E9O3l1aK2i5f6u7y6
```

Mari kita bedah artinya:
*   **`$2b$`**: Menunjukkan versi algoritma bcrypt yang digunakan.
*   **`$10$`**: Nilai **Cost Factor** (Jumlah perputaran komputasi enkripsi). Angka `10` berarti algoritma berputar sebanyak $2^{10} = 1024$ kali.
*   **`R9hKvlSop2g17GwQ2YpxOe`**: 22 Karakter pertama setelah cost factor adalah **Salt** (Garam) yang di-generate acak.
*   **`1aXn6P.G7u4Yd8E9O3l...`**: Sisa karakter di belakangnya adalah **Password Hash** asli yang sudah terenkripsi.

Saat user login, Bcrypt secara cerdas membaca 22 karakter salt di database tersebut, menggabungkannya dengan password input ketikan user, lalu mencocokkan hasil akhirnya secara aman.

---

## 5. Latihan Soal Mandiri
1. Berdasarkan penjelasan Cost Factor di atas, jelaskan apa dampak positif dan negatif bagi server API backend PMI jika kita menaikkan Cost Factor Bcrypt dari `10` menjadi `16` (yaitu memutar algoritma sebanyak $2^{16} = 65.536$ kali putaran).
2. Tuliskan kesimpulan mengapa database Rainbow Tables menjadi tidak berguna sama sekali saat kita menerapkan teknik Salting pada password database.

---

## 6. Kunci Jawaban Soal & Penjelasan

### Jawaban 1: Dampak Menaikkan Cost Factor
*   **Dampak Positif (Keamanan Super Ketat)**: Proses hashing menjadi jauh lebih kuat. Komputer hacker akan membutuhkan waktu bertahun-tahun (bahkan berabad-abad) untuk memecahkan satu password menggunakan serangan brute-force karena satu kali tebakan password membutuhkan tenaga komputasi 64 kali lipat lebih berat dibanding cost factor 10.
*   **Dampak Negatif (Beban Server Tinggi)**: Proses verifikasi password saat user mengetik tombol login di HP akan memakan waktu sangat lama (bisa memakan waktu 5 s.d 10 detik per satu kali klik login). Server backend Node.js kita akan mengalami lonjakan beban CPU 100% dan menjadi sangat lambat jika ada 50 relawan yang mencoba melakukan login secara bersamaan. Angka Cost Factor **`10` s.d `12`** adalah standar emas penyeimbang performa dan keamanan terbaik saat ini.

### Jawaban 2: Mengapa Rainbow Tables Tidak Berguna
Rainbow Tables bekerja dengan mencocokkan hash statis yang sudah dihitung sebelumnya dari kata sandi populer. Dengan adanya teknik Salting, setiap akun relawan memiliki bumbu pengacak (Salt) yang unik dan acak di dunia. Untuk memecahkan password relawan, hacker tidak bisa lagi menggunakan tabel pencarian cepat bawaan mereka. Mereka dipaksa membuat Rainbow Table baru yang dihitung khusus hanya untuk satu akun relawan tersebut (yang memakan waktu berbulan-bulan hanya untuk satu akun). Ini membuat serangan masal menjadi tidak layak dilakukan secara ekonomi dan waktu komputasi.
