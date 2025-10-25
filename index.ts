// 052168498

const numRandom: string = "052168498";

const lastDigit: number = parseInt(numRandom.charAt(numRandom.length - 1), 10);
const step: number = parseInt(numRandom.charAt(numRandom.length - 3), 10);

function printTriangle(max: number): void {
    for (let i = 1; i <= max; i++) {
        let row: string = "";
        for (let j = 1; j <= i; j++) {
            row += j + " ";
        }
        console.log(row.trim());
    }
}
// printTriangle(lastDigit);

const lastTwoDigits: number = parseInt(numRandom.slice(-2), 10);
let currentValue: number = lastTwoDigits;
function printArithmetic() {
    for (let i = 0; i <= 10; i++) {
        console.log(currentValue);
        currentValue += step;
    }
}

// printArithmetic();

let plusTen: number = lastTwoDigits + 10; //108
function printPrimes(n: number): boolean {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

for (let i = 0; i <= plusTen; i++) {
    if (printPrimes(i)) {
        console.log(i);
    }
}