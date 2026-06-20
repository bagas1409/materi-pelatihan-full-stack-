# Hari 35: Integrasi Komponen Lucide React & Tailwind
## Memperindah Halaman Dashboard dengan Ikon Vektor Dinamis Premium

Selamat datang di Hari 35! Ini adalah hari terakhir di **Fase 2 (Frontend React & UI Premium)**. 

Hari ini kita akan mempelajari cara memasang ikon vektor menggunakan library populer **Lucide React**. Menambahkan ikon visual yang tepat di samping teks menu terbukti membuat pengguna memahami isi halaman 10 kali lebih cepat daripada sekadar tulisan polos saja.

---

## 1. Mengapa Menggunakan Ikon Vektor?

### 💡 Analogi Dunia Nyata: "Rambu Lalu Lintas vs Papan Tulisan Polos"
Bayangkan Anda berkendara di jalan raya dan melihat rambu bergambar **"Garpu & Sendok Silang"**.
* Anda langsung tahu 1 detik kemudian bahwa di depan ada **Rumah Makan** tanpa perlu membaca tulisan *"Tempat Makan Restoran Padang Sederhana"* yang panjang.
* Gambar/Ikon mempercepat otak manusia menyerap informasi secara visual instan.

Di web modern, kita menggunakan ikon bertipe **SVG (vektor)**. Keuntungannya adalah gambar tidak akan pernah pecah atau buram meskipun dizoom sebesar apapun, dan kita bisa dengan mudah mengganti warnanya menggunakan kelas warna Tailwind CSS (`text-red-500`, `text-blue-500`, dll) seperti layaknya mengubah warna tulisan teks biasa!

---

## 2. Langkah Instalasi Lucide React

Instal library ikon vektor di terminal proyek Anda:
```bash
npm install lucide-react
```

Cara memakainya di komponen React sangat mudah:
```jsx
import { Droplet } from 'lucide-react';

function LencanaDarah() {
    return (
        // Droplet dipanggil layaknya komponen React biasa dengan class Tailwind!
        <Droplet className="w-5 h-5 text-red-600 animate-bounce" />
    );
}
```

---

## 3. Studi Kasus PMI: Panel Indikator Kritis Cold-Chain & Antrean

Mari kita buat sebuah panel status dengan menu navigasi navigasi dashboard admin PMI. Kita gunakan ikon-ikon representatif:
*   `Thermometer` (Sensor Suhu Kulkas)
*   `Users` (Database Relawan)
*   `Droplets` (Stok Darah UDD)
*   `Truck` (Distribusi Pengiriman Ambulans)

### Kode Contoh Lengkap:

```jsx
// src/components/MenuNavigasiDashboard.jsx
import { Thermometer, Users, Droplets, Truck, ChevronRight } from 'lucide-react';

function MenuNavigasiDashboard() {
    // Array menu dengan konfigurasi ikon masing-masing
    const listMenu = [
        { 
            nama: "Kulkas Suhu Darah", 
            detail: "Rak A1 & B2 aktif", 
            icon: Thermometer, 
            warnaIcon: "text-blue-600 bg-blue-50 border-blue-200" 
        },
        { 
            nama: "Daftar Relawan", 
            detail: "450 Orang terdaftar", 
            icon: Users, 
            warnaIcon: "text-purple-600 bg-purple-50 border-purple-200" 
        },
        { 
            nama: "Stok Kantong Darah", 
            detail: "180 kantong O, A, B, AB", 
            icon: Droplets, 
            warnaIcon: "text-red-600 bg-red-50 border-red-200" 
        },
        { 
            nama: "Pengiriman Ambulans", 
            detail: "Kurir aktif di RS Urip", 
            icon: Truck, 
            warnaIcon: "text-amber-600 bg-amber-50 border-amber-200" 
        }
    ];

    return (
        <div className="max-w-sm bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <div>
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Pusat Alat Bantu</span>
                <h3 className="text-base font-black text-slate-800">Navigasi Cepat Admin</h3>
            </div>

            {/* Menu List */}
            <div className="space-y-2">
                {listMenu.map((menu, i) => {
                    // Simpan komponen ikon ke variabel huruf kapital
                    const IconKomponen = menu.icon;

                    return (
                        <button
                            key={i}
                            className="w-full flex items-center justify-between p-3 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200 active:scale-98 text-left cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                {/* Bingkai Ikon Bulat */}
                                <div className={`p-2.5 rounded-xl border ${menu.warnaIcon}`}>
                                    {/* Merender ikon dinamis */}
                                    <IconKomponen className="w-5 h-5 stroke-[2.5]" />
                                </div>

                                <div>
                                    <h4 className="text-xs font-bold text-slate-700">{menu.nama}</h4>
                                    <p className="text-[10px] text-slate-400 mt-0.5">{menu.detail}</p>
                                </div>
                            </div>

                            {/* Ikon Panah Kanan Indikator */}
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default MenuNavigasiDashboard;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah komponen kartu peringatan darurat bernama `KartuAlarmBahaya` di `src/components/KartuAlarmBahaya.jsx`.
2. Impor ikon `AlertTriangle` (Segitiga Peringatan) dan `Bell` (Lonceng) dari library `lucide-react`.
3. Buat komponen visual kartu dengan:
   * Latar belakang merah menyala transparan (`bg-red-50/80`), border merah, sudut membulat.
   * Ikon `AlertTriangle` di sebelah kiri berukuran besar dengan animasi bergetar (`animate-bounce` atau `animate-pulse`) berwarna merah pekat (`text-red-600`).
   * Teks di tengah: Judul `"PERINGATAN SUHU"` dan Sub-judul `"Suhu kulkas plasma bocor menyentuh angka 8.2°C!"`.
   * Di sudut kanan atas terdapat ikon `Bell` kecil sebagai tombol dismiss/tutup alarm.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```jsx
// src/components/KartuAlarmBahaya.jsx
import { AlertTriangle, Bell, X } from 'lucide-react';

function KartuAlarmBahaya() {
    const matikanAlarm = () => {
        alert("Alarm dibisukan sementara.");
    };

    return (
        <div className="max-w-sm bg-red-50/85 backdrop-blur border border-red-200 rounded-2xl p-4 flex gap-3 shadow-md relative">
            
            {/* Tombol X kecil dipojok kanan untuk tutup */}
            <button 
                onClick={matikanAlarm}
                className="absolute top-3 right-3 text-red-400 hover:text-red-600 cursor-pointer"
            >
                <X className="w-4 h-4" />
            </button>

            {/* Ikon Segitiga Bahaya Bergoyang Bouncing */}
            <div className="p-2 bg-red-100 border border-red-200 rounded-xl text-red-600 self-start animate-bounce">
                <AlertTriangle className="w-5 h-5 stroke-[2.5]" />
            </div>

            {/* Konten Teks */}
            <div className="pr-4">
                <div className="flex items-center gap-1">
                    <span className="text-[10px] font-black text-red-700 uppercase tracking-wider">Alarm Kritis</span>
                    <Bell className="w-3 h-3 text-red-500 animate-pulse" />
                </div>
                <h4 className="text-xs font-black text-slate-800 mt-1">Suhu Kulkas Darurat Bocor!</h4>
                <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                    Suhu kulkas plasma terdeteksi menyentuh angka <span className="font-bold text-red-700">8.2°C</span>. Segera pindahkan kantong plasma ke Refrigerator cadangan!
                </p>
            </div>

        </div>
    );
}

export default KartuAlarmBahaya;
```
*Mengapa stroke-[2.5] disematkan pada ikon?* Atribut `stroke` pada ikon Lucide mengatur ketebalan garis gambar vektor. Nilai `2.5` membuat garis ikon terlihat lebih tebal, tegas, dan premium daripada nilai default-nya (`2`), yang sangat serasi disandingkan dengan kelas font bold/black Tailwind.
*Bagaimana cara menganimasikan ikon?* Cukup sisipkan kelas animasi bawaan Tailwind seperti `animate-bounce` (membuat ikon membal melompat ke atas-bawah) atau `animate-pulse` (membuat ikon meredup-menyala lembut seperti lampu detak jantung) ke dalam atribut `className` pada tag komponen ikon tersebut.
