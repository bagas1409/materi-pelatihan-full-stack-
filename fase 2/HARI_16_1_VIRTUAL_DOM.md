# Hari 16.1: Cara Kerja React - Virtual DOM vs Real DOM
## Memahami Bagaimana React Menggambar Ulang Antarmuka Secara Cepat di Balik Layar

Selamat datang di Hari 16.1! Ini adalah materi tambahan penting untuk membantu Anda memahami keajaiban teknologi React.

Sebelum kita menulis banyak kode React, ada pertanyaan mendasar yang wajib dipahami oleh setiap developer profesional: *Mengapa React sangat cepat? Dan apa bedanya dengan HTML/JavaScript biasa (Vanilla JS)?* Jawabannya terletak pada konsep **Virtual DOM** (DOM Virtual).

---

## 1. Apa itu DOM (Document Object Model)?

### 💡 Analogi Dunia Nyata: "Cetak Biru Rumah vs Fisik Bangunan Asli"
*   **Real DOM (Bangunan Fisik Semen & Batu Bata)**: Adalah elemen HTML asli yang digambar di layar browser Anda (seperti tag `<div>`, `<h1>`, atau `<button>`).
    *   Jika Anda ingin merubah warna cat satu jendela kamar, di web tradisional (Vanilla JS/jQuery), browser dipaksa merobohkan seluruh tembok kamar tersebut lalu membangunnya kembali dari nol hanya untuk memperbarui satu cat jendela. Proses ini sangat boros tenaga dan membuat browser melambat (*Reflow & Repaint*).
*   **Virtual DOM (Cetak Biru/Blueprint Kertas)**: Adalah tiruan replika kertas yang sangat ringan dari bangunan asli.
    *   Sebelum menyentuh semen dan batu bata asli, Anda mencoret-coret perubahan warna cat jendela di atas kertas cetak biru terlebih dahulu. Mengubah coretan kertas jauh lebih cepat dan murah daripada meruntuhkan tembok semen sungguhan.

---

## 2. Proses Rekonsiliasi (Reconciliation) di React

Ketika data di aplikasi React Anda berubah, React tidak langsung memodifikasi HTML asli di layar. React melakukan 3 langkah cerdas ini:

1.  **Membuat Cetak Biru Baru**: React menggambar seluruh struktur halaman baru di dalam **Virtual DOM** (memori RAM komputer Anda) yang sangat cepat.
2.  **Mendeteksi Perbedaan (Diffing Algorithm)**: React membandingkan cetak biru baru tersebut dengan cetak biru lama. React mencari tahu: *"Oh, ternyata hanya angka stok darah Golongan A yang berubah dari 10 menjadi 12. Bagian header, menu samping, dan footer tetap sama."*
3.  **Tambal Sulam Minimalis (Patching/Paint)**: React mendatangi Real DOM (HTML asli di browser) dan **hanya merubah** elemen teks angka Golongan A saja. Bagian lain di layar browser tidak disentuh sama sekali.

Proses pembandingan cerdas ini disebut **Reconciliation**.

---

## 3. Perbandingan Kode: Vanilla JS vs React

Mari kita lihat perbedaan taktis saat kita ingin merubah teks status stok darah darurat.

### Cara Vanilla JS (Menyentuh DOM Asli Secara Kasar):
Setiap kali status berubah, browser mencari elemen fisik di halaman web lalu menimpa kontennya langsung.

```javascript
// Browser terpaksa mencari ID elemen di seluruh halaman HTML
const elemenStatus = document.getElementById("status-darah");
elemenStatus.innerText = "Stok Darah A Menipis!"; // Langsung merubah Real DOM secara paksa
```

### Cara React (Menyerahkan Logika ke Virtual DOM):
Kita hanya merubah data state, dan membiarkan React yang menentukan bagian terkecil mana yang perlu diperbarui secara efisien.

```jsx
// React memantau state. Saat setStatus dipanggil, 
// React membandingkan Virtual DOM dan memperbarui Real DOM di koordinat yang tepat secara hening.
const [status, setStatus] = useState("Aman");

return (
  <div id="status-darah">{status}</div>
);
```

---

## 4. Latihan Soal Mandiri
1. Berdasarkan penjelasan analogi di atas, simpulkan mengapa memanipulasi Real DOM secara langsung menggunakan Vanilla JavaScript/jQuery dianggap lambat untuk aplikasi web modern yang memiliki ribuan data dinamis.
2. Jelaskan apa yang dimaksud dengan istilah *Diffing Algorithm* dalam siklus kerja Virtual DOM React.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban 1:
Memanipulasi Real DOM secara langsung dianggap lambat karena setiap kali ada perubahan kecil pada data (meskipun hanya satu huruf di tabel berisi 1.000 baris), browser harus menghitung ulang tata letak visual seluruh halaman dari atas ke bawah, memproses gaya CSS ulang, dan menggambar ulang piksel layar (*Reflow & Repaint*). Proses fisik ini memakan resource CPU browser yang sangat besar dan menyebabkan efek layar berkedip/patah-patah pada browser.

### Jawaban 2:
*Diffing Algorithm* adalah algoritma pembanding super cepat yang dimiliki React untuk membandingkan dua pohon cetak biru Virtual DOM (sebelum dan sesudah perubahan data). Algoritma ini berjalan dalam kompleksitas waktu $O(n)$, memungkinkan React mendeteksi perubahan sekecil apapun di antara ribuan baris kode dalam hitungan mikrodetik, lalu membuat daftar instruksi perubahan minimal sebelum diserahkan ke layar browser.
