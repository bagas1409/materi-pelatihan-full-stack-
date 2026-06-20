# Hari 90: Final End-to-End (E2E) Testing Ekosistem PMI
## Uji Alur Utuh Terintegrasi: HP Relawan -> Database Server Cloud -> Web Admin Monitor

Selamat datang di Hari 90! Hari ini adalah **puncak akhir hari ke-90 dari pelatihan intensif kita**. 

Seluruh modul mandiri dari JavaScript Dasar hingga rilis web dan mobile app telah sukses disusun. Hari ini kita akan mempelajari cara melakukan pengujian akhir secara menyeluruh (**End-to-End Testing**) untuk membuktikan bahwa ketiga subsistem yang kita bangun (Frontend Web Admin + Backend Express DB + Mobile App) bekerja sinkron secara harmonis di bawah skenario kasus nyata PMI.

---

## 1. Konsep Pengujian End-to-End (E2E)

### 💡 Analogi Dunia Nyata: "Simulasi Gladi Bersih Skema Bencana CITO PMI"
Bayangkan jajaran staf UDD PMI Lampung mengadakan latihan simulasi gladi bersih penanganan bencana skala provinsi.
*   **Pengujian Unit (Unit Test)**: Hanya mengetes apakah jarum suntik steril, atau apakah ban mobil ambulans berputar baik. (Sederhana).
*   **Pengujian Integrasi (Integration Test)**: Mengetes apakah kunci sirine ambulans terhubung dengan sistem kelistrikan mesin.
*   **Pengujian E2E (Gladi Bersih Penuh)**: Mengetes skenario lengkap penyelamatan nyawa dari awal sampai akhir:
    1.  Ada laporan telepon masuk tentang kecelakaan parah di jalan lintas.
    2.  Petugas admin menekan tombol sirine darurat di markas.
    3.  Kurir melompat masuk ambulans, berkendara menyusuri jalan raya, mengambil kantong darah dari kulkas, dan menyuntikkannya ke tubuh korban di lokasi bencana.
    4.  Seluruh alur dicatat dalam jurnal rekam medis. Jika satu rantai di atas terputus $\rightarrow$ Latihan simulasi dianggap gagal.

E2E testing memastikan seluruh sistem komputer terhubung mulus tanpa sumbatan bug di tengah jalan.

---

## 2. Studi Skenario E2E Riil: Siklus Donor Darah PMI Lampung

Kita akan menguji skenario ideal relawan dari proses pendaftaran mandiri lewat handphone hingga visualisasinya di monitor komputer pusat UDD PMI.

### Diagram Alur Data E2E:
```mermaid
sequenceDiagram
    participant HP as Mobile App (Relawan)
    participant API as Backend Cloud (Express + Prisma)
    participant DB as Database Terpusat (PostgreSQL)
    participant Web as Web Admin (Petugas UDD)

    HP->>API: 1. Registrasi Akun Baru (Nama, Email, Password)
    API->>DB: 2. Hashing Password & Simpan data relawan
    DB-->>API: Data Sukses Tersimpan
    API-->>HP: Kirim balik token JWT Login Sukses
    HP->>API: 3. Daftarkan Antrean Donor (Budi, Gol O) dengan Token
    API->>DB: 4. Validasi Zod & Simpan data relawan aktif
    API-->>HP: Pendaftaran Antrean Sukses
    Web->>API: 5. Ambil data antrean terbaru (Polling / Refetch)
    API->>DB: Query data relawan aktif include Region
    DB-->>API: Kembalikan relawan aktif
    API-->>Web: Serahkan data JSON
    Web->>Web: 6. Render Data Relawan "Budi" (Gol O) di Layar Monitor
```

---

## 3. Checklist Langkah Uji Coba E2E Mandiri (Langkah Demi Langkah)

Lakukan pengujian fisik berikut untuk memastikan kesuksesan instalasi sistem:

1.  **Tahap 1: Verifikasi Server Backend Cloud**
    *   Buka Postman/Insomnia. Tembak endpoint online Anda: `GET https://pmi-backend-api.onrender.com/api/uji-koneksi`.
    *   Pastikan respon bertuliskan status `"sukses": true`.
2.  **Tahap 2: Registrasi Relawan via Mobile App**
    *   Buka aplikasi **DonorKu** di HP Anda.
    *   Masuk ke menu pendaftaran kuesioner. Isi nama: `"Budi Santoso"`, berat badan: `"65 kg"`, usia: `"24 tahun"`, dan golongan darah: `"O"`.
    *   Ketuk tombol **"Kirim Data Antrean"**.
    *   Pastikan kotak notifikasi pop-up native HP berdering bertuliskan *"✓ Pendaftaran Sukses: Nomor antrean Anda berhasil dicatat"*.
3.  **Tahap 3: Pemantauan di Web Admin**
    *   Buka laptop Anda dan buka website admin panel online: `https://donorku-admin.vercel.app/dashboard`.
    *   Perhatikan panel antrean relawan aktif di dashboard.
    *   Tanpa menekan refresh browser, tunggu beberapa detik (menguji sistem polling real-time Hari 83).
    *   Pastikan nama **`Budi Santoso`** dengan golongan darah **`O`** otomatis terbit di baris tabel antrean relawan paling atas secara hening.
4.  **Tahap 4: Ekspor Laporan Akhir**
    *   Di website admin, klik tombol **"Unduh Laporan PDF"**.
    *   Buka berkas file PDF yang terunduh otomatis tersebut.
    *   Pastikan nama **`Budi Santoso`** sudah tercetak rapi di dalam tabel baris data laporan PDF.

---

## 4. Evaluasi Akhir 90 Hari Belajar Coding
Selamat! Jika semua checklist di atas berhasil lolos tanpa memunculkan pesan error, Anda telah resmi **menguasai seluruh arsitektur full-stack engineer modern**.

Anda telah bertransformasi dari seseorang yang awam coding (Hari 1) menjadi developer mandiri yang mampu membangun, mengamankan, merilis, dan memelihara aplikasi web dan mobile berskala besar untuk kemanusiaan tanpa bergantung pada bantuan AI. Teruslah berkarya menyebarkan kebaikan lewat baris kode Anda!
```
[HARI 90: KELULUSAN PELATIHAN PMI SINKRON 100% SUKSES]
```
