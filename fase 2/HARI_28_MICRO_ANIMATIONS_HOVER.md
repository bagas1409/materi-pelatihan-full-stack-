# Hari 28: Micro-Animations & Interaktivitas Hover
## Menambahkan Animasi Halus & Efek Interaktif pada Matrix Stok Darah

Selamat datang di Hari 28! Hari ini kita akan belajar tentang **Micro-Animations** dan efek **Hover** (saat kursor mouse berada di atas elemen). 

Di web amatir, jika Anda mengklik tombol atau mengarahkan mouse, perubahan warna terjadi secara instan dan kaku (seperti lampu mati yang langsung dinyalakan). Di web premium, perubahan warna tersebut mengalir dengan sangat halus (seperti lampu redup/dimmer). Transisi halus ini membuat aplikasi terasa hidup dan dinamis.

---

## 1. Apa itu Micro-Animations?

### 💡 Analogi Dunia Nyata: "Tombol Sakelar Lampu vs Tombol Pegas"
* **Tombol Sakelar Lampu Kasar**: Saat Anda tekan, bunyi *klik* keras dan lampu menyala kasar.
* **Tombol Pegas Mewah (Micro-Animation)**: Saat Anda tekan sedikit, ada sensasi memantul (*rebound*) lembut yang memberikan sinyal ke jari Anda bahwa tombol berhasil ditekan.

Di dunia web, sensasi pegas ini diciptakan dengan memadukan:
1. **Transition**: Mengatur agar perubahan warna atau ukuran tidak terjadi mendadak, melainkan ada durasi transisi (misal: 200 milidetik).
2. **Transform**: Menggeser posisi (`translate`), memperbesar (`scale`), atau memutar (`rotate`) elemen sedikit saat disentuh.
3. **Shadow Transition**: Membuat bayangan membesar lembut saat kursor melayang di atas kartu untuk menunjukkan kartu tersebut "melayang mendekati mata".

---

## 2. Kelas Transisi Utama di Tailwind CSS
*   `transition-all`: Mengaktifkan efek transisi untuk semua perubahan gaya (warna, bayangan, ukuran).
*   `duration-200`: Mengatur lamanya transisi berlangsung selama 200 ms (0.2 detik).
*   `hover:scale-105`: Memperbesar ukuran kartu menjadi 105% saat mouse melayang di atasnya.
*   `hover:-translate-y-1`: Menggeser posisi kartu ke atas sebanyak 4 pixel saat kursor masuk (efek melayang).
*   `active:scale-95`: Mengecilkan tombol sedikit saat diklik (simulasi pegas membal).

---

## 3. Studi Kasus PMI: Grid Matrix Stok Darah Interaktif

Mari kita buat sebuah panel matriks persediaan darah. Setiap golongan darah diletakkan di dalam card dengan micro-animation: kartu melayang ke atas dan bayangan menebal saat didekati mouse, dan efek membal pegas saat diklik.

### Kode Contoh Lengkap:

```jsx
// src/components/MatrixStokDarah.jsx

function MatrixStokDarah() {
    const listStok = [
        { gol: "A", qty: 25, warna: "bg-red-50 hover:bg-red-100/80 border-red-200 text-red-700" },
        { gol: "B", qty: 42, warna: "bg-blue-50 hover:bg-blue-100/80 border-blue-200 text-blue-700" },
        { gol: "AB", qty: 8,  warna: "bg-purple-50 hover:bg-purple-100/80 border-purple-200 text-purple-700" },
        { gol: "O", qty: 156, warna: "bg-emerald-50 hover:bg-emerald-100/80 border-emerald-200 text-emerald-700" }
    ];

    return (
        <div className="p-6 bg-slate-50 rounded-3xl max-w-lg border border-slate-100">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4">
                Pilih Golongan Darah (Matrix Stok)
            </h3>

            {/* Grid 4 Kolom */}
            <div className="grid grid-cols-4 gap-3">
                {listStok.map((item) => (
                    <button
                        key={item.gol}
                        className={`
                            // 1. Desain Dasar Card
                            flex flex-col items-center justify-center p-4 rounded-2xl border text-center
                            
                            // 2. Kunci Transisi Halus (TRANSITION & DURATION)
                            transition-all duration-300 ease-out
                            
                            // 3. Efek Hover (Melayang & Bayangan Lembut)
                            hover:-translate-y-1 hover:shadow-md
                            
                            // 4. Efek Klik Membal (Pegas Active Scale)
                            active:scale-95 cursor-pointer
                            
                            ${item.warna}
                        `}
                    >
                        {/* Nama Golongan Darah */}
                        <span className="text-xl font-black">{item.gol}</span>
                        
                        {/* Jumlah Stok Font Mono */}
                        <span className="text-xs font-mono font-black mt-2">
                            {item.qty} <span className="text-[8px] font-semibold">Ktg</span>
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default MatrixStokDarah;
```

---

## 4. Latihan Soal Mandiri
1. Buatlah komponen bernama `TombolDarurat` di `src/components/TombolDarurat.jsx`.
2. Tombol ini adalah tombol pengiriman sinyal darurat CITO ke sopir ambulans.
3. Desain tombol dengan ketentuan:
   * Warna latar merah pekat (`bg-red-600`), teks putih tebal, sudut membulat lebar.
   * Saat kursor melayang di atasnya (`hover`), ubah warna latar ke merah lebih gelap (`bg-red-700`) dan tambahkan sedikit kilau bayangan merah (`shadow-red-500/50`).
   * Berikan animasi denyut nadi konstan (`animate-pulse`) di sekeliling tombol.
   * Saat tombol diklik (`active`), gunakan efek membal mengecil (`scale-95`).
   * Pastikan seluruh perubahan transisi berlangsung mulus selama 200ms.

---

## 5. Kunci Jawaban Soal & Penjelasan

Berikut adalah kode solusi yang benar:

```jsx
// src/components/TombolDarurat.jsx
function TombolDarurat() {
    const kirimSinyalCito = () => {
        alert("🚨 Sinyal Darurat CITO Terkirim ke semua Kurir!");
    };

    return (
        <div className="p-8 flex justify-center bg-white rounded-2xl border border-slate-100 max-w-xs shadow-sm">
            <button
                onClick={kirimSinyalCito}
                className="
                    // 1. Tampilan Dasar
                    px-6 py-3 bg-red-600 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg
                    
                    // 2. Transisi & Durasi
                    transition-all duration-200 ease-in-out
                    
                    // 3. Efek Hover (Merah Gelap & Glow Bayangan Merah)
                    hover:bg-red-700 hover:shadow-red-500/30 hover:shadow-xl
                    
                    // 4. Efek Pegas Diklik
                    active:scale-95
                    
                    // 5. Animasi Pulse (Denyut Nadi Darurat)
                    animate-pulse
                    
                    cursor-pointer
                "
            >
                🚨 Kirim CITO Darurat
            </button>
        </div>
    );
}

export default TombolDarurat;
```
*Mengapa ease-in-out penting?* Kelas `ease-in-out` mengatur percepatan transisi agar melambat lembut di awal dan di akhir perubahan, bukan linier kaku.
*Mengapa animate-pulse penting?* Animasi ini membuat tombol membesar-mengecil berdenyut secara otomatis terus-menerus untuk memancing perhatian petugas saat ada situasi darurat.
*Mengapa hover:shadow-red-500/30 penting?* Ini memberikan bayangan berpendar (neon glow) merah lembut di sekeliling tombol saat kursor mendekat, meningkatkan nuansa kedaruratan.
