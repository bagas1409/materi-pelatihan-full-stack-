// const name = " bagas permana";
// let age =23;
// let apakahbenar = true;


//  age =34;
// console.log (name + " " + age);
// console.log(apakahbenar);


// const name = "bagas permana";
// const age = 23;
// const beratBadan = 70.5;
// const isAceepted = true;

// const isUsiaCukup = age >= 18;
// const isBeratBadan1 = beratBadan <= 60;
// const isSehat = isAceepted === true;
// const submit = isUsiaCukup && isBeratBadan1  && isSehat;
// const jumlah = 60;
// const volume = 1420;

// const jumlahDarah = jumlah * volume;


// console.log(isUsiaCukup);
// console.log(isBeratBadan1);
// console.log(isSehat);
// console.log("apakah boleh donior" + " " + submit);
// console.log(jumlahDarah) ;
 

// const name = "bagas permana";
// const sistolik = 136;

// let statusTensi ="";
// let apakahBolehDonor = false;

// if(sistolik <= 90 ){
//     statusTensi = "darah rendah";
//     apakahBolehDonor = false;
// }else if (sistolik >=90  && sistolik <=140 ){
//     statusTensi = "darah normah"
//     apakahBolehDonor =true;
// }else {
// statusTensi = "darah tinggi";
// apakahBolehDonor = false;
// }

// console.log("nama ", name); 
// console.log("darah kamu " , sistolik)
// console.log("status tensi ", statusTensi);
// console.log("kondisi saat ini ", apakahBolehDonor ? "boleh" : "tidak", " donor");


// const suhuKulkas = 1.5;
// let statusSuhu = "";
// let checkSuhu = false;

// if (suhuKulkas <=2.0){
//     statusSuhu = "suhu terlalu dingin awas bisa beku"
//     checkSuhu = false;
// }else if (suhuKulkas >= 2.0 && suhuKulkas <= 6.0 ){
//     statusSuhu = "suhu normal";
//     checkSuhu = true;
// }else {
//     statusSuhu = "terlalu panas ";
// checkSuhu = false;
// }
// console.log("suhu kamu ",suhuKulkas, " saat ini")
// console.log("saat ini indikator mu berada di ", statusSuhu)
// console.log("status saat ini adalah ", statusSuhu)
// console.log("kamu harus ", checkSuhu ? "naikan " : "turunkan ", "suhu")


// const tipe = "petarung"

// let deskripsi = "";

// switch(tipe){
//         case "sihir":
//             deskripsi = "tipe penyihir ? apakah kamu pilih ?";
//             break;

//             case "pembunuh":
//                 deskripsi ="tipe jarak dekat dengan status kesempatan serangan kritis 100%";
//                 break;

//                 case "petarung":
//                     deskripsi = "sangat kekar dan armornya 100%";
//                     break;

//                     default:
//                         deskripsi ="pilihan tidak di temukan";
// }

// console.log(tipe)
// console.log(deskripsi)


// const jenisSusu = "susu coklat q" ;

// let merk = "";

// switch (jenisSusu){
//     case "keju":
//         merk = "asin gurih";
//         break
//         case "susu putih":
//             merk = "terbuat dari sapi";
//             break
//             case "susu coklat":
//                 merk = "di campur coklat";
//                 break
//                 default :
//                 merk = "tidak ada susu yang cocok";
// }



// console.log(jenisSusu)
// console.log(merk)



// const daftarAntrian = ["bagas", "asep", "king kipli", "adam"];


// for (let i = 0; i < daftarAntrian.length; i++) {
// console.log(`nomor antrean ${i+1} : saudara/i ${daftarAntrian[i] } "silahkan masuk`)
// }

// daftarAntrian.forEach((nama, indeks  ) =>{
//     console.log(`[loker A] antrean #${indeks + 1} : ${nama}` )
// }
// )

// console.log("\n=== DISTRIBUSI DARAH DARURAT ===");
// let kantongDarahDarurat = 3;

// while (kantongDarahDarurat > 0) {
//     console.log(`Mengirim 1 Kantong. Sisa kantong darurat: ${kantongDarahDarurat}`);
//     kantongDarahDarurat--; // Kurangi jumlah kantong agar loop tidak jalan selamanya
// }
// console.log("Stok darah darurat habis!");


// const dataStok = [12, 4, 18, 2, 9];

// console.log("=== MONITORING STOK HARIAN ===");
// dataStok.forEach((stok, indeks) => {
//     if (stok < 5) {
//         console.log(`Gudang Boks #${indeks + 1} - Stok Kritis! Jumlah hanya: ${stok}`);
//     } else {
//         console.log(`Gudang Boks #${indeks + 1} - Stok aman: ${stok}`);
//     }
// });


// const namaLokasi = ["jambi", "lampung", "bengkulu", "palembang"];

// namaLokasi.forEach(
//     (lokasi, indeks)=> {
//        console.log(`jalan ${indeks , "tempat"} ${lokasi}`)
//     }
// )



// Kamu memiliki daftar nama penonton yang sudah mengantre di depan gerbang. 
// Beberapa penonton memiliki tiket VIP, dan sisanya memiliki tiket REGULER.
// Tugasmu:

// Gunakan perulangan forEach untuk menyapa setiap penonton satu per satu berdasarkan urutannya.

// Gunakan Backtick (``) dan ${} untuk mencetak pesan di console.

// Di dalam perulangan, cek jenis tiketnya menggunakan if / else:

// Jika tiketnya "VIP", cetak: "Penonton #[nomor_urut] - [nama]: Silakan masuk lewat Jalur Karpet Merah!"

// Jika tiketnya "REGULER", cetak: "Penonton #[nomor_urut] - [nama]: Silakan masuk lewat Jalur Umum."

// (Petunjuk: Ingat, nomor urut manusia dimulai dari 1, sedangkan indeks komputer dimulai dari 0).



const tiketKonser = [
    {nama : "bagas", tiket : "VIP"},
    {nama : "cianis", tiket : "REGULER"},
    {nama : "polsek", tiket : "VIP"},
    {nama : "jaya", tiket : "VIP"},
    {nama : "king karbon", tiket : "REGULER"},
    {nama : "aasus", tiket : "VIP"},
    {nama : "gumilang", tiket : "VIP"},
    {nama : "panji", tiket : "REGULER"},
]

tiketKonser.forEach((orang, indeks) =>{
    const nomorUrut = indeks + 1;

    if (orang.tiket === "VIP"){
        console.log(`penonton ${nomorUrut } - ${orang.nama} :silahkan masuk jalur karpetmerah`)
    }else if (orang.tiket === "REGULER" ){
        console.log(`penonton ${nomorUrut } - ${orang.nama} : silahkan masuk lewat jalur umum`)
    }
})
