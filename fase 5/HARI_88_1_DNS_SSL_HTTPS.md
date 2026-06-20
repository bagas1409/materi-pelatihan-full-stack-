# Hari 88.1: Infrastruktur Web - Cara Kerja DNS & SSL/TLS HTTPS
## Memahami Bagaimana Nama Domain Diubah Menjadi IP Server, Serta Bagaimana Data Transaksi Darah Dienkripsi di Internet

Selamat datang di Hari 88.1! Ini adalah materi tambahan penting untuk memberikan wawasan infrastruktur jaringan internet bagi pengembang full-stack.

Di Hari 88, kita mendeploy server backend ke Render dan mendapatkan domain gratis dengan awalan **`https://`**. Namun, untuk melengkapi pemahaman profesional Anda: *Bagaimana sebenarnya sistem internet global menerjemahkan nama domain teks (seperti pmi.or.id) menjadi alamat fisik komputer server? Dan mengapa protokol HTTPS (SSL/TLS) wajib dipasang di setiap website medis?* Mari kita pelajari penjelasannya.

---

## 1. Bagaimana DNS (Domain Name System) Bekerja?

### 💡 Analogi Dunia Nyata: "Buku Kontak Telepon HP Global"
Komputer di internet berkomunikasi menggunakan nomor identitas numerik yang rumit bernama **IP Address** (contoh: `142.250.190.46`). Manusia tentu kesulitan menghafal deretan angka tersebut hanya untuk membuka Google.
*   **Domain Name (`pmi.or.id`)**: Adalah nama kontak nama panggilan manusia yang mudah diingat (seperti nama kontak *"Budi"* di HP Anda).
*   **DNS Server**: Adalah **buku daftar kontak telepon** raksasa milik operator telekomunikasi internet.
*   **Alurnya**: Saat Anda mengetik `pmi.or.id` di browser:
    1.  Browser Anda menghubungi Server DNS terdekat bertanya: *"Halo DNS, tolong carikan berapa nomor telepon (IP Address) milik pmi.or.id?"*
    2.  DNS membaca buku kontaknya, lalu menjawab: *"Nomor IP-nya adalah 103.24.12.8"*.
    3.  Browser melompat menghubungi IP `103.24.12.8` tersebut untuk mengambil data server.

---

## 2. Mengapa HTTPS (SSL/TLS) Wajib untuk Data Medis?

Saat data mengalir menembus kabel Wi-Fi dan router internet umum, data tersebut rentan disadap.

### 💡 Analogi Dunia Nyata: "Mengirim Surat Kartu Pos vs Surat di Dalam Kotak Baja Gembok"
*   **HTTP Biasa (Surat Kartu Pos Tanpa Amplop)**: Anda menulis data login username dan password di atas selembar kartu pos terbuka, lalu menitipkannya ke kurir pengantar. Setiap kurir pos, pemilik warung Wi-Fi kopi, atau penyedia kartu seluler yang dilewati surat tersebut bisa membaca tulisan password Anda dengan mudah (**Man-in-the-Middle Attack**).
*   **HTTPS (Kotak Baja Ber-gembok Sandi)**: Sebelum menyerahkan surat ke kurir, Anda memasukkannya ke dalam kotak brankas baja yang terkunci gembok sandi rumit. Hanya komputer server PMI di ujung jalan yang memiliki anak kunci untuk membuka gembok tersebut. Kurir pos di sepanjang jalan hanya melihat kotak baja polos tanpa bisa mengintip isinya sama sekali.

Proses pengamanan kotak baja ini dilakukan oleh sertifikat **SSL/TLS** (Secure Sockets Layer / Transport Layer Security) yang ditandai dengan **ikon gembok terkunci** di pojok browser Anda.

---

## 3. Jenis-Jenis Record Penting di DNS Dashboard
Saat Anda membeli domain kustom (custom domain) di penyedia layanan domain (seperti Niagahoster/Rumahweb) untuk dipasang di Render/Vercel, Anda akan mengisi tabel **DNS Records**:

1.  **`A Record` (Address)**: Menghubungkan nama domain langsung ke alamat fisik **IPv4** server (contoh: `pmi.or.id` $\rightarrow$ `103.24.12.8`).
2.  **`CNAME Record` (Canonical Name)**: Alias yang menghubungkan satu subdomain ke domain utama lain (contoh: `api.pmi.or.id` $\rightarrow$ `pmi-backend.onrender.com`).
3.  **`MX Record` (Mail Exchanger)**: Mengatur rute pengiriman surat elektronik (email) resmi domain instansi PMI.

---

## 4. Latihan Soal Mandiri
1. Analisis mengapa sistem perbankan dan portal medis kemanusiaan (seperti database relawan dan pasien PMI) melarang keras transaksi login jika protokol website masih menggunakan HTTP biasa (tanpa huruf 'S' di belakangnya).
2. Jelaskan fungsi dari *CNAME Record* pada tabel DNS saat kita ingin menghubungkan subdomain website admin kita (misal `admin.pmi.or.id`) dengan server hosting gratis Vercel.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban 1: Larangan HTTP Polos
*   Pada protokol HTTP polos, seluruh transmisi data (termasuk password login admin, rekam medis golongan darah pasien, penyakit menular, dll) dikirim dalam bentuk teks polos (*Plain Text*).
*   Jika ada pihak ketiga jahat di jaringan Wi-Fi publik yang sama melakukan penyadapan (*Packet Sniffing*), mereka bisa merekam password admin dan membajak sesi login untuk mengacaukan stok darah nasional. HTTPS menjamin kerahasiaan (*Confidentiality*) dan keaslian data (*Integrity*) lewat enkripsi kunci publik-privat.

### Jawaban 2: Fungsi CNAME Record
*   Vercel menyediakan domain dinamis yang alamat IP servernya bisa berubah sewaktu-waktu di latar belakang sistem cloud global mereka.
*   Jika kita menggunakan *A Record* (menunjuk IP statis), website kita akan mati jika Vercel mengganti IP server mereka.
*   Dengan *CNAME*, kita membuat alias nama teks: `admin.pmi.or.id` diarahkan untuk mencari alamat `cname.vercel-dns.com`. Vercel yang bertugas mencocokkan IP ter-update di belakang layar secara otomatis sehingga rute domain kustom kita aman dari ancaman mati server mendadak.
