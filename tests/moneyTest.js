import { formatCurrency } from "../scripts/utils/money.js";

console.log('test suite: format currency');
console.log('convert cents into dollers');

if(formatCurrency(2019) === '20.19') {
  console.log('passed');
} else {
  console.log('failed');
}

console.log('works with 0');

if(formatCurrency(0) === '0.00') {
  console.log('passed');
} else {
  console.log('failed');
}

console.log('rounds up to nearest');

if(formatCurrency(2000.5) === '20.01') {
  console.log('passed');
} else {
  console.log('failed');
}

console.log('rounds up to nearest');

if(formatCurrency(2000.4) === '20.00') {
  console.log('passed');
} else {
  console.log('failed');
}

