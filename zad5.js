function primeFactors(n){
    if (n <= 1) return '';

  let factors = [];
  let num = n;

  
  let count = 0;
  while (num % 2 === 0) {
    count++;
    num /= 2;
  }
  if (count > 0) {
    factors.push({ p: 2, n: count });
  }

  
  let divisor = 3;
  while (divisor * divisor <= num) {
    count = 0;
    while (num % divisor === 0) {
      count++;
      num /= divisor;
    }
    if (count > 0) {
      factors.push({ p: divisor, n: count });
    }
    divisor += 2;
  }
  if (num > 1) {
    factors.push({ p: num, n: 1 });
  }
  return factors
    .map(({ p, n }) => `(${p}${n > 1 ? `**${n}` : ''})`)
    .join('');
}