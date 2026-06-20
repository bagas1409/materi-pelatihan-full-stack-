const requestMasuk = {
    id: "REQ-778",
    pengirim: "RS Advent Bandar Lampung",
    pasien: "Dewi Lestari",
    golonganDarah: "O",
    tingkatUrgensi: "DARURAT",
    jumlahKantong: 4
};

// 1. Menggunakan Destructuring Objek untuk mengekstrak data
const { pengirim, golonganDarah, tingkatUrgensi, jumlahKantong } = requestMasuk;

// 2. Membuat Arrow Function untuk memformat ringkasan data
const buatRingkasan = (rs, gol, qty, status) => {
    return `[${status}] ${rs} membutuhkan ${qty} Kantong Darah Golongan ${gol}.`;
};

// 3. Memanggil Arrow Function dengan variabel destructuring
const ringkasanLaporan = buatRingkasan(pengirim, golonganDarah, jumlahKantong, tingkatUrgensi);
console.log(ringkasanLaporan);



// const minta = {
//     id : "jawa",
//     nama : "bagas",
//     prodi : "rpl",
//     kentel : "arif"
// };

// const {nama , prodi, kentel } = minta;
// const lihatSemua = (aku, kelas, tejo) => {
//     return `[${nama}] diharapkan masuk kelas karna sudah di tunggu oleh rekan dari ${kelas} dan teman mu ${kentel} sudah ada`
// } ;

// const panggilBagas = lihatSemua(nama, prodi , kentel);
// console.log(panggilBagas)


// tinggiBadan = 140;

// const statusTinggi = tinggiBadan <= 130 ? "kurang tinggi" : "tinggi";
// console.log(statusTinggi)

const relawan = {
    namaLengkap: "Rudi Hartono",
    golonganDarah2: "B",
    totalDonor: 12
};

const {namaLengkap, golonganDarah2, totalDonor} = relawan;
const cekPredikat = (jumlah) => {
    return jumlah <= 10 ? "kamu gak hebat" : "kamu hebat"
}
const done = cekPredikat(totalDonor);
console.log(done)