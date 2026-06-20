const stokDarah = [
    {golongan : "A" , sisah : 15},
    {golongan : "AB" , sisah : 5},
    {golongan : "B" , sisah : 45},
    {golongan : "C" , sisah : 1}
   
]


const status = stokDarah.filter(item => item.sisah < 5 );
console.log(status)

const warning = status.map(item => {
    return `peringatan: stok darah ${item.golongan} siah ${item.sisah}`;
})
console.log(warning)
console.log("\n=== DAFTAR NOTIFIKASI DASHBOARD (HASIL MAP) ===");
warning.forEach(pesan => console.log(pesan));