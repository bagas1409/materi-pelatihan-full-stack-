# Hari 85: Export Laporan Stok Darah ke PDF / Excel
## Menyusun Tombol Cetak Berkas Laporan Distribusi Bulanan untuk Diserahkan ke Kepala UDD

Selamat datang di Hari 85! Hari ini kita akan mempelajari cara membuat fitur **Ekspor Laporan** dalam bentuk berkas dokumen resmi: **PDF** (menggunakan pustaka **`pdfkit`**) dan **Excel** (menggunakan pustaka **`exceljs`**) langsung dari server backend Node.js.

Di instansi PMI, setiap akhir bulan petugas logistik wajib menyerahkan lampiran laporan fisik (kertas cetak) berisi rekapitulasi jumlah stok masuk dan keluar kepada Kepala UDD PMI sebagai arsip negara. Mengetik data secara manual dari database ke Microsoft Word satu per satu sangat melelahkan. Kita akan membuat tombol otomatis sekali klik langsung jadi berkas rapi.

---

## 1. Konsep Pembuatan Dokumen di Backend

### 💡 Analogi Dunia Nyata: "Mesin Fotokopi & Mengisi Formulir Kosong"
*   **Pembuatan PDF (`pdfkit`)**: Seperti Anda berdiri di depan meja gambar arsitek. Anda mengambil kertas gambar putih kosong, menggunakan penggaris besi untuk menarik garis tabel border hitam, menempelkan stempel logo PMI di pojok kanan atas, lalu mengetik huruf teks di koordinat kotak baris yang pas. Hasil akhirnya berupa file PDF steril yang tidak bisa diedit orang lain (siap cetak printer).
*   **Pembuatan Excel (`exceljs`)**: Seperti Anda menyodorkan buku binder kotak-kotak kosong kalkulator. Anda memberi tahu: *"Kolom A baris 1 diisi nama barang, kolom B baris 1 diisi angka jumlah"*. File Excel ini luwes, bisa dibuka di aplikasi Microsoft Excel / Google Sheets untuk diolah rumusnya oleh jajaran staf tata usaha.

---

## 2. Instalasi Pustaka Dokumen
Ketik di terminal backend Express Anda:
```bash
npm install pdfkit exceljs
```

---

## 3. Studi Kasus PMI: Endpoint Cetak Laporan Distribusi Darah

Kita akan membuat dua endpoint API backend:
1.  **`/api/laporan/excel`**: Menghasilkan berkas spreadsheet `.xlsx`.
2.  **`/api/laporan/pdf`**: Menghasilkan berkas dokumen tata letak `.pdf`.

### Kode Contoh Lengkap:

```javascript
// src/controllers/laporan.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const PDFDocument = require('pdfkit'); // Pustaka PDF
const ExcelJS = require('exceljs'); // Pustaka Excel

// 1. ENDPOINT: GENERATE EXCEL DOCUMENT
const cetakLaporanExcel = async (req, res) => {
    try {
        const stocks = await prisma.bloodStock.findMany();

        // Buat workbook baru
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Laporan Stok UDD');

        // Set kolom header tabel
        worksheet.columns = [
            { header: 'ID Stok', key: 'id', width: 25 },
            { header: 'Golongan Darah', key: 'golonganDarah', width: 15 },
            { header: 'Jumlah (Kantong)', key: 'jumlah', width: 20 },
            { header: 'Terakhir Diupdate', key: 'updatedAt', width: 25 }
        ];

        // Masukkan baris data dari database
        stocks.forEach(stock => {
            worksheet.addRow({
                id: stock.id,
                golonganDarah: stock.golonganDarah,
                jumlah: stock.jumlah,
                updatedAt: stock.updatedAt.toLocaleString('id-ID')
            });
        });

        // Set style header tebal
        worksheet.getRow(1).font = { bold: true };

        // Set response header agar browser mendownload sebagai file Excel
        res.setHeader(
            'Content-Type',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader(
            'Content-Disposition',
            'attachment; filename=laporan_stok_pmi.xlsx'
        );

        // Tulis data langsung ke aliran response browser (stream)
        await workbook.xlsx.write(res);
        res.end();

    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

// 2. ENDPOINT: GENERATE PDF DOCUMENT
const cetakLaporanPdf = async (req, res) => {
    try {
        const stocks = await prisma.bloodStock.findMany();

        const doc = new PDFDocument({ margin: 40 });

        // Set response header sebagai PDF
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=laporan_stok_pmi.pdf');

        // Sambungkan aliran PDF langsung ke output HTTP response
        doc.pipe(res);

        // --- MENGGAMBAR ISI PDF ---
        
        // Judul Dokumen
        doc.fontSize(16).font('Helvetica-Bold').fillColor('#dc2626').text('UDD PMI PROVINSI LAMPUNG', { align: 'center' });
        doc.fontSize(10).font('Helvetica').fillColor('#64748b').text('Laporan Rekapitulasi Persediaan Darah Bulanan', { align: 'center' });
        doc.moveDown(2); // Beri jarak spasi ke bawah

        // Garis Pembatas
        doc.moveTo(40, doc.y).lineTo(570, doc.y).strokeColor('#cbd5e1').stroke();
        doc.moveDown(1.5);

        // Render Data List
        doc.fontSize(11).fillColor('#1e293b');
        stocks.forEach((stock, idx) => {
            doc.text(
                `${idx + 1}. Golongan Darah ${stock.golonganDarah}: ${stock.jumlah} Kantong`,
                { bullet: false }
            );
            doc.moveDown(0.5);
        });

        // Tanda Tangan Kepala UDD (Pojok Kanan Bawah)
        doc.moveDown(3);
        const yPosisiTtd = doc.y;
        doc.text('Bandar Lampung, ' + new Date().toLocaleDateString('id-ID'), 380, yPosisiTtd, { align: 'right', width: 180 });
        doc.moveDown(2.5);
        doc.font('Helvetica-Bold').text('Kepala UDD PMI Lampung', 380, doc.y, { align: 'right', width: 180 });

        // Akhiri penulisan PDF (Selesai menggambar)
        doc.end();

    } catch (error) {
        res.status(500).json({ sukses: false, pesan: error.message });
    }
};

module.exports = { cetakLaporanExcel, cetakLaporanPdf };
```

---

## 4. Latihan Soal Mandiri
1. Analisis alur data stream `doc.pipe(res)` pada generator PDF di atas.
2. Jelaskan fungsi `res.setHeader('Content-Disposition', 'attachment; filename=...')` dalam mengarahkan tindakan browser web saat merespon dokumen tersebut (apakah langsung mendownload atau sekadar menampilkan teks kode acak di layar browser).

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban Fungsi HTTP Header:
1.  **Header `Content-Type`**: Memberi tahu browser jenis file asli yang dikirimkan. Tanpa header ini, browser menganggap kiriman data biner PDF/Excel sebagai teks HTML biasa, sehingga browser akan merender deretan karakter aneh rusak (seperti `JVBERi0xLjMKJcfs...`) di halaman layar.
2.  **Header `Content-Disposition: attachment`**: Parameter ini bertindak sebagai **perintah paksa download**. Saat browser melihat kata `attachment`, browser tidak akan mencoba membuka file tersebut di dalam tab jendela rute, melainkan langsung memicu kotak pop-up simpan file ke dalam folder unduhan HP/PC pengguna secara otomatis.
3.  **Opsi `inline`**: Jika Anda merubah kata `attachment` menjadi **`inline`** (contoh: `Content-Disposition: inline; filename=laporan.pdf`), browser akan mencoba membuka dan menampilkan visual halaman PDF tersebut secara langsung di dalam tab browser (menggunakan PDF Reader bawaan Chrome/Edge) tanpa mendownloadnya terlebih dahulu.
