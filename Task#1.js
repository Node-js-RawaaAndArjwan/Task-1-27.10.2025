//רואא טריף
// ארג'ואן עביד
const num = 230;
let count = 0;
count += Number(num % 2 == 0) + Number(num % 3 == 0) + Number(num % 5 == 0);
// count += Number(num%3==0);
// count += Number(num%5==0);
console.log(count);
