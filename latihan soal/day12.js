const heroPower= {
astro: "lunox",
maksmen: "iritel",
wiponmaster: "alucard",
mage: "aurora"
}

const {astro, maksmen, wiponmaster, mage} = heroPower;

const items = (l, i, a, r) =>  `hero pertama adalah ${l} yang kedua ada ${i} dan ${a} , ${r}`
const exsekusi = items(astro, maksmen, wiponmaster,mage)
console.log(exsekusi)