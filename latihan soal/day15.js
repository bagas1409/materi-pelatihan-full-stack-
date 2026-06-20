

// 1. Fungsi Simulasi Pengiriman ke Server Pusat menggunakan Promise
const kirimLaporanCitoKeServer = (dataLaporan) => {
    return new Promise((resolve, reject) => {
        // Kita simulasikan kondisi jaringan internet (ganti ke false untuk menguji error)
        const koneksiInternetLancar = true;

        console.log("Menghubungkan ke secure server UDD pusat...");
        
        // setTimeout digunakan untuk membuat jeda tunggu selama 2 detik (2000 milidetik)
        setTimeout(() => {
            if (koneksiInternetLancar) {
                // resolve dipanggil jika proses sukses
                resolve(`SUKSES: Laporan CITO ID ${dataLaporan.id} diterima Server Pusat.`);
            } else {
                // reject dipanggil jika terjadi gangguan koneksi
                reject("TIMEOUT: Gagal mengirim data. Server pusat tidak merespon.");
            }
        }, 2000);
    });
};

// 2. Fungsi Utama Asinkron untuk memproses tombol klik kirim laporan
const prosesKlikKirimLaporan = async () => {
    console.log("=== MEMULAI PENGIRIMAN LAPORAN DARURAT CITO ===");

    // Data laporan yang akan dikirim
    const dataCito = { id: "CITO-911", golDarah: "AB", jumlah: 5 };

    try {
        // AWAIT: Mencegah baris di bawahnya dieksekusi sebelum kirimLaporanCitoKeServer selesai
        const hasilResponse = await kirimLaporanCitoKeServer(dataCito);
        
        // Baris ini hanya berjalan jika resolve dipanggil (koneksi internet lancar)
        console.log("\nKoneksi Berhasil!");
        console.log("Respon Server:", hasilResponse);

    } catch (gagal) {
        // Blok ini otomatis dijalankan jika reject dipanggil (koneksi internet mati)
        console.log("\n⚠️ GANGGUAN DETEKSI KONEKSI!");
        console.log("Pesan Kesalahan:", gagal);
        console.log("Tindakan Cadangan: Menyimpan antrean CITO secara lokal di memori HP sementara...");
    } finally {
        // Akhir dari proses, apapun hasilnya (sukses/gagal) baris ini akan selalu berjalan
        console.log("\n=== PROSES PENGIRIMAN SELESAI ===");
    }
};
// Menjalankan fungsi utama
prosesKlikKirimLaporan();





const cekSensorSuhu = (sensorRusak) => {
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if(sensorRusak) {
                resolve(`sensor rusak suhu panas ${sensorRusak.id}`)
            }else {
                reject(`sensor berhasil di cek, kondisi saat ini stabil`)
            }
        }, 1000)
    })
}


const prosesKlikSuhu = async () => {
    console.log("mulai")
    const data = { id : "241215", suhu : "43 derajat" , size : "32"}
    const suhuLancar = true;

    try {
        const hasilSuhu = await cekSensorSuhu(data);
        console.log("berhasil ya")
        console.log("hasilnya dari server,", hasilSuhu);
    } catch (error) {
        console.log("gagal")
        console.log("pesan eror" , error)
    }finally {
        console.log("stop")
    }

}

prosesKlikSuhu();

