const kulkasDarah = [
    {golongan: "A", qty: 14},
    {golongan: "B", qty: 34},
    {golongan: "0", qty: 44},
    {golongan: "AB", qty: 114},
]

const totalDarah = kulkasDarah.reduce((total, item) => {
    return total + item.qty
}, 0)

console.log(totalDarah)

const daftarDonor = [
    {id: "3cx90cd", nama : "saga", alamat : "pringsewu"},
    {id: "339dd", nama : "bagas", alamat : "pesawaran"},
    {id: "3sf34d", nama : "kilang", alamat : "pringsewu"},
    {id: "3d232d", nama : "bani", alamat : "pesawaran"},
]

const daftarAlamat = daftarDonor.find(daftar => daftar.alamat === "pringsewu")


if (daftarAlamat){
    console.log(`dari ${daftarAlamat.alamat} bernama ${daftarAlamat.nama}`)
}else{
    console.log("tidak ada yang daftar")
}