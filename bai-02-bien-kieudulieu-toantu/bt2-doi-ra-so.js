const vndText = '3.600.000 ₫';
const usdText = '  $2,400.00 ';

const vndAmount = Number(vndText.replaceAll('.', '').replace('₫', '').trim());
const usdAmount = Number(usdText.replace('$', '').replaceAll(',', '').trim());

console.log(vndAmount, typeof vndAmount);
console.log(usdAmount, typeof usdAmount);

let strTotal = 'Showing 1 to 25 of 137 entries';
const total = strTotal.split(' ')[5];
console.log(total, typeof total);