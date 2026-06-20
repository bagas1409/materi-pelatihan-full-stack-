# Hari 89.1: Siklus Rilis Otomatis - Konsep CI/CD
## Memahami Cara Kerja Otomatisasi GitHub Actions, Render, dan Vercel Saat Kode Program Di-update

Selamat datang di Hari 89.1! Ini adalah materi tambahan penting untuk mengenalkan budaya kerja industri software engineer modern (**DevOps**).

Di Hari 88 dan 89, Anda melihat keajaiban: *Begitu kita menekan tombol git push ke repositori GitHub, website Vercel dan Render secara otomatis melakukan proses build ulang dan memperbarui tampilan web online dalam 1 menit tanpa kita perlu login ke dashboard mereka kembali.* Sistem otomatisasi rilis ini dinamakan **CI/CD** (Continuous Integration / Continuous Delivery).

---

## 1. Apa itu CI/CD?

### 💡 Analogi Dunia Nyata: "Ban Berjalan Pabrik Perakitan Mobil Otomatis"
Bayangkan Anda adalah direktur pabrik perakitan mobil ambulans PMI.
*   **Rilis Manual (Gaya Lama)**: Setiap kali mekanik merancang klakson baru, dia harus membongkar pintu mobil sendiri, memasang kabel manual dengan obeng, melakukan tes nyala sendiri, lalu mencat mobil secara manual. Sangat lambat dan rawan lupa mengencangkan sekrup (Banyak bug lolos ke konsumen).
*   **Pipa CI/CD (Ban Berjalan Robot Pabrik)**: Mekanik cukup menggambar desain klakson di komputer lalu menekan tombol kirim. Ban berjalan otomatis bergerak:
    1.  **Tahap CI (Integrasi - Uji Robot)**: Lengan robot mengangkat klakson, menaruhnya di bawah mesin press uji ketahanan, dan membunyikan sirine 10 kali. Jika sirine berbunyi fals, robot menyalakan alarm merah dan membuangnya ke tong sampah (Uji Tes Gagal).
    2.  **Tahap CD (Rilis - Pasang Otomatis)**: Jika tes lolos, ban berjalan menyerahkan mobil ke robot cat untuk disemprot kilat dan dikirim langsung ke pelabuhan ekspor (Otomatis Deploy online).

---

## 2. Rincian Dua Rantai Utama

### A. CI (Continuous Integration - Penggabungan & Pengujian)
CI fokus pada menjaga kebersihan dan kualitas kode saat digabungkan oleh banyak programmer.
*   Begitu Anda melakukan `git push`, script otomatis (seperti **GitHub Actions**) akan menyala di server cloud virtual untuk:
    *   Memeriksa apakah ada penulisan kode yang salah ketik (*Linting*).
    *   Menjalankan test case otomatis (*Unit Testing*).
    *   Memastikan kode aman dari celah keamanan pustaka (*Security Scanning*).

### B. CD (Continuous Deployment - Pengiriman Otomatis)
CD fokus pada pengiriman produk matang ke tangan pengguna akhir tanpa intervensi tangan manusia.
*   Jika tahap CI sukses lulus 100%, server CD (seperti Vercel/Render) langsung menarik kode baru tersebut, membungkusnya (*Production Bundling*), dan memperbarui server online global seketika.

---

## 3. Alur Visual CI/CD Pipeline

```mermaid
graph LR
    A[Ketik Kode Baru] --> B[Git Push ke GitHub]
    B --> C{CI: Jalankan Uji Tes}
    C -- TES GAGAL --> D[Kirim Email Alarm Error ke Developer]
    C -- TES LOLOS --> E{CD: Build Produksi}
    E --> F[Deploy Update ke Server Vercel / Render]
    F --> G[Aplikasi Pengguna Ter-update Nyata]
```

---

## 4. Latihan Soal Mandiri
1. Berdasarkan skema alur di atas, sebutkan keuntungan utama bagi tim pengembang PMI jika menerapkan pipa CI/CD otomatis dibanding melakukan proses compile dan upload file manual via FTP/cPanel setiap kali ada perbaikan bug.
2. Jelaskan apa dampak negatif bagi reputasi aplikasi DonorKu jika kita langsung menerapkan tahap *CD (Deployment)* ke server produksi tanpa melewati tahap *CI (Integration Testing)* terlebih dahulu.

---

## 5. Kunci Jawaban Soal & Penjelasan

### Jawaban 1: Keuntungan Pipa CI/CD
*   **Mengeliminasi Kelalaian Manusia (Human Error)**: Developer seringkali lupa menjalankan perintah testing di komputernya sebelum mengunggah file. Robot CI/CD tidak pernah lupa menjalankan seluruh baris uji tes secara konsisten.
*   **Efisiensi Waktu**: Tidak perlu lagi melakukan kompilasi manual di laptop lokal (yang memakan waktu 10 menit), mengekspor file zip, lalu mengunggahnya secara perlahan lewat FileZilla/FTP. Cukup ketik `git push`, lalu tinggalkan minum kopi; server akan ter-update sendiri secara otomatis di awan.

### Jawaban 2: Bahaya Melewatkan CI (Testing)
*   Jika tahap CD langsung dieksekusi tanpa pengujian CI:
    *   Ada kemungkinan kode yang tidak sengaja salah ketik (misal: typo nama kolom database) terunggah langsung ke server online Render.
    *   Akibatnya: Server backend online akan langsung mengalami mati total (*Crash Server*) sesaat setelah dideploy, dan seluruh relawan di Lampung tidak bisa membuka menu login di HP mereka secara mendadak. Pipa CI bertindak sebagai katup pengaman sebelum kode rusak menyentuh server rilis produksi.
```
[FASE 5: PENUTUPAN MATERI TAMBAHAN INTEGRASI SUKSES]
```
