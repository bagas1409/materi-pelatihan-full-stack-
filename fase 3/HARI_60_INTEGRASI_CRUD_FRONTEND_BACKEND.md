# Hari 60: Integrasi CRUD Relasional Frontend-Backend
## Menyinkronkan Penambahan Event Donor Keliling Cabang UDD Langsung Memperbarui DB

Selamat datang di Hari 60! Hari ini adalah **hari penutupan Fase 3**. Kita akan menggabungkan seluruh pemahaman kita tentang CRUD Relasional (Frontend React + Backend Express + Database Prisma) ke dalam satu fitur utuh yang fungsional.

Kita akan membangun fitur **Pendaftaran Event Donor Darah Keliling**. 
Aturan relasinya: Setiap Event Donor Darah Keliling (`Event`) wajib dikaitkan secara spesifik ke salah satu wilayah Kantor Cabang UDD PMI (`Region`) sebagai penyelenggaranya.

---

## 1. Merancang Alur Kerja CRUD Relasional Frontend-Backend

### 💡 Analogi Dunia Nyata: "Membuka Cabang Tenda Tensi Darah Keliling"
Bayangkan UDD PMI Lampung ingin mendirikan tenda donor darah darurat di Lapangan Enggal Bandar Lampung.
1. **Penyelenggara Resmi**: Tenda tersebut tidak boleh berdiri tanpa penanggung jawab. Harus ditunjuk cabang mana yang memimpin (misal PMI Cabang Metro / `regionId`).
2. **Koordinasi Frontend (Form Pendaftaran)**: Petugas admin mengisi data nama event *"Donor Darah Sukarela Ramadan"*, lokasi *"Lapangan Enggal"*, tanggal, dan **memilih Cabang UDD Penyelenggara** dari dropdown pilihan wilayah.
3. **Penyimpanan di Rak Berkas Terkait**: Server backend menerima data event beserta ID Cabang-nya, memverifikasi kecocokan ID tersebut di tabel `Region` database, lalu menyimpan baris event baru yang terikat kuat ke ID cabang penyelenggaranya.

---

## 2. Model Database di `schema.prisma`
Pastikan model relasi event sudah dideklarasikan di skema database Anda:

```prisma
model Region {
  id         String       @id @default(uuid())
  namaCabang String
  kota       String
  stocks     BloodStock[]
  events     Event[]      // Relasi One-to-Many: Satu cabang bisa menyelenggarakan banyak event
}

model Event {
  id         String   @id @default(uuid())
  namaEvent  String
  lokasi     String
  tanggal    DateTime
  
  // Relasi kunci tamu menunjuk ke Region
  regionId   String
  region     Region   @relation(fields: [regionId], references: [id])
}
```

---

## 3. Implementasi Kode Backend (Express + Prisma)

### Controller Event (`src/controllers/event.controller.js`)
```javascript
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// 1. Ambil semua event lengkap beserta info Cabang penyelenggaranya
const ambilSemuaEvent = async (req, res) => {
    try {
        const events = await prisma.event.findMany({
            include: {
                region: true // Include info cabang penanggung jawab
            },
            orderBy: { tanggal: 'asc' }
        });
        res.json({ sukses: true, data: events });
    } catch (err) {
        res.status(500).json({ sukses: false, pesan: err.message });
    }
};

// 2. Buat event baru terikat ke regionId
const buatEventBaru = async (req, res) => {
    try {
        const { namaEvent, lokasi, tanggal, regionId } = req.body;

        if (!namaEvent || !lokasi || !tanggal || !regionId) {
            return res.status(400).json({ sukses: false, pesan: "Semua data wajib diisi!" });
        }

        const eventBaru = await prisma.event.create({
            data: {
                namaEvent,
                lokasi,
                tanggal: new Date(tanggal), // Format string tanggal ke tipe Date DB
                regionId
            },
            include: {
                region: true // Kembalikan juga info region penyelenggara
            }
        });

        res.json({ sukses: true, pesan: "Event donor keliling berhasil diterbitkan!", dataBaru: eventBaru });
    } catch (err) {
        res.status(500).json({ sukses: false, pesan: err.message });
    }
};

module.exports = { ambilSemuaEvent, buatEventBaru };
```

---

## 4. Implementasi Kode Frontend (React)

### Komponen Pengelola Event (`src/pages/KelolaEvent.jsx`)
Komponen ini menarik data daftar region untuk dropdown pilihan, menyajikan form input event baru, dan menampilkan tabel daftar event secara terintegrasi.

```jsx
import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { Calendar, MapPin, Building, Plus } from 'lucide-react';

function KelolaEvent() {
    const [events, setEvents] = useState([]);
    const [regions, setRegions] = useState([]);
    const [loading, setLoading] = useState(true);

    // State Form Input
    const [namaEvent, setNamaEvent] = useState("");
    const [lokasi, setLokasi] = useState("");
    const [tanggal, setTanggal] = useState("");
    const [regionId, setRegionId] = useState("");

    // Ambil data awal dari database
    const muatDataAwal = async () => {
        setLoading(true);
        try {
            const responEvent = await API.get('/events');
            const responRegion = await API.get('/regions'); // Untuk dropdown list wilayah
            
            setEvents(responEvent.data.data);
            setRegions(responRegion.data.data);
            
            if (responRegion.data.data.length > 0) {
                setRegionId(responRegion.data.data[0].id); // Set default dropdown ke cabang pertama
            }
        } catch (err) {
            console.error("Gagal menarik data integrasi:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        muatDataAwal();
    }, []);

    const handleSubmitEvent = async (e) => {
        e.preventDefault();
        try {
            const respon = await API.post('/events', {
                namaEvent,
                lokasi,
                tanggal,
                regionId
            });

            // Sinkronisasi data ke state list utama di React tanpa refresh halaman
            setEvents(prev => [...prev, respon.data.dataBaru]);
            
            // Bersihkan form
            setNamaEvent("");
            setLokasi("");
            setTanggal("");
            alert("Sukses: Event donor keliling berhasil diterbitkan!");
        } catch (err) {
            alert(err.response?.data?.pesan || "Gagal menyimpan event!");
        }
    };

    if (loading) return <div className="p-6 text-xs text-slate-400 italic">Menyinkronkan data event...</div>;

    return (
        <div className="p-6 space-y-6 max-w-4xl">
            <div>
                <span className="text-[10px] font-black uppercase text-red-600 tracking-wider">Fase 3 Penutup</span>
                <h2 className="text-xl font-black text-slate-800">Manajemen Event Donor Keliling</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 1. SEKTOR FORM INPUT (KIRI) */}
                <div className="md:col-span-1 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 h-fit">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Rancang Event Baru</h3>
                    
                    <form onSubmit={handleSubmitEvent} className="space-y-3 text-xs">
                        <div className="space-y-1">
                            <label className="font-bold text-slate-500">Nama Kegiatan</label>
                            <input
                                type="text"
                                required
                                placeholder="Contoh: Donor Darah Sukarela Ramadhan"
                                value={namaEvent}
                                onChange={(e) => setNamaEvent(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="font-bold text-slate-500">Lokasi Tenda</label>
                            <input
                                type="text"
                                required
                                placeholder="Contoh: Aula Kantor Kecamatan"
                                value={lokasi}
                                onChange={(e) => setLokasi(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="font-bold text-slate-500">Tanggal Pelaksanaan</label>
                            <input
                                type="date"
                                required
                                value={tanggal}
                                onChange={(e) => setTanggal(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="font-bold text-slate-500">Cabang Penanggung Jawab</label>
                            <select
                                value={regionId}
                                onChange={(e) => setRegionId(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none"
                            >
                                {regions.map(r => (
                                    <option key={r.id} value={r.id}>{r.namaCabang}</option>
                                ))}
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl cursor-pointer text-xs transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Terbitkan Event</span>
                        </button>
                    </form>
                </div>

                {/* 2. SEKTOR DAFTAR TABEL EVENT (KANAN) */}
                <div className="md:col-span-2 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Jadwal Event Aktif</h3>
                    
                    <div className="space-y-3">
                        {events.map((ev) => (
                            <div 
                                key={ev.id} 
                                className="p-4 border border-slate-100 bg-slate-50 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3 text-xs"
                            >
                                <div className="space-y-2">
                                    <h4 className="font-black text-slate-800 text-sm">{ev.namaEvent}</h4>
                                    <div className="flex flex-wrap gap-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-red-500" /> {ev.lokasi}</span>
                                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-blue-500" /> {new Date(ev.tanggal).toLocaleDateString('id-ID')}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200/50 px-3 py-1.5 rounded-xl text-[10px] font-black text-slate-600 self-start sm:self-center">
                                    <Building className="w-3.5 h-3.5" />
                                    <span>{ev.region?.namaCabang}</span>
                                </div>
                            </div>
                        ))}

                        {events.length === 0 && (
                            <p className="text-center text-[10px] text-slate-400 italic py-6">Belum ada agenda donor keliling yang direncanakan.</p>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default KelolaEvent;
```

---

## 5. Latihan Soal Mandiri
1. Analisis alur integrasi relasional di atas.
2. Buatlah skenario penanganan error di backend jika client mengirimkan request `buatEventBaru` dengan parameter `regionId` yang tidak terdaftar sama sekali di database.
3. Jelaskan cara menangani kegagalan relasi tersebut menggunakan metode Prisma `.findUnique()` pada region sebelum melakukan create event.

---

## 6. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode controller penanganan error relasi yang benar:

```javascript
// Penanganan Error Relasi di src/controllers/event.controller.js
const buatEventBaruSafe = async (req, res) => {
    try {
        const { namaEvent, lokasi, tanggal, regionId } = req.body;

        // 1. Cari tahu apakah regionId yang dikirim client benar-benar ada di DB
        const regionTerdaftar = await prisma.region.findUnique({
            where: { id: regionId }
        });

        // 2. Jika region tidak terdaftar, hentikan proses dan kirim error 400
        if (!regionTerdaftar) {
            return res.status(400).json({
                sukses: false,
                pesan: "Error: Cabang PMI penyelenggara tidak terdaftar di sistem pusat!"
            });
        }

        // 3. Jika region valid, lanjutkan proses pendaftaran event
        const eventBaru = await prisma.event.create({
            data: {
                namaEvent,
                lokasi,
                tanggal: new Date(tanggal),
                regionId
            },
            include: { region: true }
        });

        res.json({ sukses: true, dataBaru: eventBaru });
    } catch (err) {
        res.status(500).json({ sukses: false, pesan: err.message });
    }
};
```
*Mengapa pengecekan regionId manual ini disarankan?:* Jika kita tidak mengecek manual dan langsung melakukan `prisma.event.create()`, server database SQL akan menolak request tersebut karena pelanggaran batasan relasi asing (Foreign Key Constraint Error). Prisma akan melempar kode error rumit yang bisa memicu kegagalan sistem internal jika tidak ditangkap dengan try-catch. Melakukan `.findUnique()` terlebih dahulu memberikan pesan kesalahan yang jauh lebih spesifik, bersahabat, dan mudah dipahami oleh programmer frontend.
*Selamat! Anda telah menyelesaikan seluruh rangkaian integrasi Frontend, Backend, dan Database Relasional di Fase 3.*
