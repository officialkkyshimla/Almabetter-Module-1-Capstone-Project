function isprime(n) {
    if (n < 2) { return false; }
    for (let i = 2; i <= Math.sqrt(n); ++i) {
        if (n % i === 0) {
            return false;
        }

        
    }
    return true;
}

function primeInterval(num) {
    let result = [];
    for (let i = 1; i <= num; ++i) {
        if (isprime(i)) {
            result.push(i)
        }
    }
    return result;
}

console.log(primeInterval(20))