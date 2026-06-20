function hitungKekuranganStok(stokSaatIni, stokMinimumTarget) {
    if (stokSaatIni < stokMinimumTarget) {
        return stokMinimumTarget - stokSaatIni;
    } else {
        return 0; // Stok sudah cukup, tidak ada kekurangan
    }
}

const stokGolonganB = 12;
const targetMinB = 20;

const jumlahKekurangan = hitungKekuranganStok(stokGolonganB, targetMinB);
console.log(`\nGolongan Darah B kekurangan sebanyak: ${jumlahKekurangan} Kantong.`);


function hitungPoinDonasi(jumlahDonorSukses) {
    const poinPerDonor = 10;
    const totalPoin = jumlahDonorSukses * poinPerDonor;
    return totalPoin;
}

const poinRelawan = hitungPoinDonasi(6);
console.log("Total Poin Akumulasi Relawan:", poinRelawan, "Poin");