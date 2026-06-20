# Hari 27: Tipografi & Kerapatan Informasi UI (Data Density)
## Mendesain Tabel Transaksi Distribusi yang Padat Informasi dan Mudah Dibaca

Selamat datang di Hari 27! Hari ini kita akan mempelajari cara mengatur **Tipografi** (jenis tulisan) dan **Data Density** (kerapatan informasi) pada halaman web. 

Dalam aplikasi administrasi medis seperti sistem PMI, petugas harus melihat puluhan transaksi sekaligus tanpa harus melakukan *scroll* yang melelahkan. Kita akan belajar cara menyajikan data yang padat, ringkas, namun tetap nyaman di mata.

---

## 1. Apa itu Data Density?

### 💡 Analogi Dunia Nyata: "Membaca Koran vs Membaca Buku Cerita Anak"
* **Buku Cerita Anak (Low Density)**: Memiliki tulisan yang sangat besar, spasi sangat longgar, dan banyak gambar. Cocok untuk santai, tapi tidak bisa menampung banyak informasi dalam satu halaman.
* **Koran (High Density)**: Memiliki tulisan yang kecil, kolom-kolom rapat, namun teratur rapi. Dalam sekali lihat, mata Anda bisa menangkap puluhan berita sekaligus karena struktur tata letaknya yang sangat padat.

Di dashboard Admin Panel PMI, kita butuh **gaya koran (high density)** untuk tabel stok dan transaksi agar petugas tidak kesulitan mengawasi status logistik yang berubah cepat.

---

## 2. Aturan Kerapatan Informasi yang Baik (Clean Data Density)
Agar data yang padat tidak terlihat seperti "sampah tulisan acak-acakan" yang memusingkan kepala, ikuti 3 prinsip ini:
1. **Gunakan Font Monospace untuk Angka**: Angka jumlah stok atau kode ID harus menggunakan font bertipe `font-mono` (seperti kurir mesin tik). Mengapa? Karena lebar setiap karakter angka di font mono adalah sama, sehingga baris angka dalam tabel akan berbaris lurus sejajar ke bawah dan mudah dibandingkan.
2. **Kontras Ukuran & Ketebalan**: Bedakan secara tegas antara judul kolom (kecil, abu-abu, huruf kapital) dengan isi kolom (tebal, hitam/gelap).
3. **Pemberian Spasi Presisi**: Gunakan padding vertikal kecil (`py-2` atau `py-3`) pada baris tabel agar data rapat, tapi berikan padding horizontal longgar (`px-6`) agar tulisan tidak menabrak batas pinggir layar.

---

## 3. Studi Kasus PMI: Tabel Distribusi Darah RS Swasta

Mari kita buat tabel ringkasan pengiriman darah yang padat data (High Density) namun terlihat sangat profesional.

### Kode Contoh Lengkap:

```jsx
// src/components/TabelDistribusiPadat.jsx

function TabelDistribusiPadat() {
    // Data simulasi pengiriman darah ke Rumah Sakit rekanan
    const logDistribusi = [
        { idKirim: "TX-901", rsTujuan: "RS Advent Bandar Lampung", gol: "O", qty: 10, jam: "10:15 WIB", status: "DIANTAR" },
        { idKirim: "TX-902", rsTujuan: "RS Urip Sumoharjo", gol: "AB", qty: 2, jam: "10:30 WIB", status: "TIBA" },
        { idKirim: "TX-903", rsTujuan: "RS Medika Pringsewu", gol: "B", qty: 5, jam: "10:45 WIB", status: "TIBA" },
        { idKirim: "TX-904", rsTujuan: "RS Mitra Husada", gol: "A", qty: 7, jam: "11:00 WIB", status: "PERSIAPAN" }
    ];

    return (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
                
                {/* HEAD TABLE: Label header kolom kecil, kapital, abu-abu tebal */}
                <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                        <th className="px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-slate-400">ID Kirim</th>
                        <th className="px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-slate-400">Rumah Sakit Tujuan</th>
                        <th className="px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-slate-400 text-center">Gol</th>
                        <th className="px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-slate-400 text-center">Qty</th>
                        <th className="px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-slate-400">Waktu</th>
                        <th className="px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-slate-400 text-right">Status</th>
                    </tr>
                </thead>

                {/* BODY TABLE: Data padat (py-2) dengan font-mono untuk angka */}
                <tbody className="divide-y divide-slate-100 text-xs">
                    {logDistribusi.map((item) => (
                        <tr key={item.idKirim} className="hover:bg-slate-50/80 transition-colors">
                            {/* ID menggunakan font-mono */}
                            <td className="px-4 py-2 font-mono text-slate-400 font-semibold">{item.idKirim}</td>
                            
                            {/* Nama RS dengan font-sans semi-bold */}
                            <td className="px-4 py-2 font-semibold text-slate-800">{item.rsTujuan}</td>
                            
                            {/* Golongan Darah */}
                            <td className="px-4 py-2 text-center">
                                <span className="inline-block bg-red-50 border border-red-200 text-red-700 font-black px-1.5 py-0.5 rounded text-[10px]">
                                    {item.gol}
                                </span>
                            </td>
                            
                            {/* Qty menggunakan font-mono tebal agar berbaris rapi */}
                            <td className="px-4 py-2 text-center font-mono font-black text-slate-800">{item.qty}</td>
                            
                            {/* Waktu Jam */}
                            <td className="px-4 py-2 text-slate-500 font-semibold">{item.jam}</td>
                            
                            {/* Status Alinyemen Kanan */}
                            <td className="px-4 py-2 text-right">
                                <span className={`inline-block text-[9px] font-black px-2 py-0.5 rounded-full border ${
                                    item.status === "TIBA" 
                                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                                        : item.status === "DIANTAR"
                                        ? "bg-blue-50 border-blue-200 text-blue-700"
                                        : "bg-slate-50 border-slate-200 text-slate-500"
                                }`}>
                                    {item.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}

export default TabelDistribusiPadat;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah komponen bernama `TabelStokKulkas` di `src/components/TabelStokKulkas.jsx`.
2. Sajikan data array berikut ke dalam bentuk tabel padat data (High Density):
   ```javascript
   const kulkasDarah = [
       { rak: "RAK-A", gol: "O", total: 42, suhuMin: 2.1, suhuMax: 3.8 },
       { rak: "RAK-B", gol: "A", total: 18, suhuMin: 2.4, suhuMax: 4.1 },
       { rak: "RAK-C", gol: "B", total: 7, suhuMin: 1.9, suhuMax: 3.5 }
   ];
   ```
3. Gunakan styling padding baris yang rapat (`py-1.5` atau `py-2`), terapkan `font-mono` untuk kolom `total`, `suhuMin`, dan `suhuMax` agar posisi desimalnya sejajar rapi ke bawah.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```jsx
// src/components/TabelStokKulkas.jsx
function TabelStokKulkas() {
    const kulkasDarah = [
        { rak: "RAK-A", gol: "O", total: 42, suhuMin: 2.1, suhuMax: 3.8 },
        { rak: "RAK-B", gol: "A", total: 18, suhuMin: 2.4, suhuMax: 4.1 },
        { rak: "RAK-C", gol: "B", total: 7, suhuMin: 1.9, suhuMax: 3.5 }
    ];

    return (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                        <th className="px-3 py-2 text-[9px] font-black uppercase text-slate-400">Nomor Rak</th>
                        <th className="px-3 py-2 text-[9px] font-black uppercase text-slate-400 text-center">Golongan</th>
                        <th className="px-3 py-2 text-[9px] font-black uppercase text-slate-400 text-center">Total Stok</th>
                        <th className="px-3 py-2 text-[9px] font-black uppercase text-slate-400 text-right">Suhu Min/Max</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                    {kulkasDarah.map((r) => (
                        <tr key={r.rak} className="hover:bg-slate-50">
                            <td className="px-3 py-1.5 font-bold text-slate-700">{r.rak}</td>
                            <td className="px-3 py-1.5 text-center">
                                <span className="bg-red-50 text-red-600 px-1.5 py-0.5 rounded text-[10px] font-bold">{r.gol}</span>
                            </td>
                            {/* Font mono untuk angka stok agar lurus vertikal */}
                            <td className="px-3 py-1.5 text-center font-mono font-black text-slate-800">{r.total}</td>
                            {/* Font mono untuk angka desimal suhu */}
                            <td className="px-3 py-1.5 text-right font-mono text-slate-400">
                                {r.suhuMin}°C / {r.suhuMax}°C
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TabelStokKulkas;
```
*Mengapa font-mono sangat membantu pada kolom suhu?* Tanpa font-mono, angka desimal seperti `2.1` dan `1.9` akan memiliki lebar yang berbeda karena karakter `"1"` dan `"2"` memiliki lebar pixel bawaan yang berbeda. Font-mono memastikan posisi tanda titik desimal (`.`) sejajar lurus ke bawah, yang mempermudah dokter memindai data suhu secara cepat.
*Mengapa py-1.5 digunakan?* Ini membatasi tinggi baris sehingga petugas dapat melihat 2x lebih banyak baris data di layar komputer tanpa scroll.
