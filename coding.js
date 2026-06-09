const hewan = "Jerapah";
const tumbuhan = "Rumput";
let jumlah = 3;

console.log(hewan);
console.log(tumbuhan);
console.log(jumlah);

jumlah = 5;

console.log(jumlah);


// 5 Jerapah makan rumput
console.log(`${jumlah} ${hewan} makan ${tumbuhan}`);
console.log(jumlah, hewan, "makan", tumbuhan);
console.log(jumlah + " " + hewan + " " + "makan" + " " + tumbuhan);

const isActive = true;
const number = 10;

if (isActive || number > 10) {
    console.log("Aktif");
} else {
    console.log("Tidak Aktif");
}

/*  
    Jika umur kurang dari 17 tahun maka anak-anak
    Jika umur antara dari 17 - 25 tahun maka remaja
    Jika umur lebih dari 25 tahun maka dewasa
*/
const umur = 25;

if (umur < 17) {
    console.log("Anak-anak");
} else if (umur >= 17 && umur <= 25 ) {
    console.log("Remaja");
} else {
    console.log("Dewasa");
}

// For loop statement
for (let i = 0; i <= 10; i++) {
    console.log(i);
}