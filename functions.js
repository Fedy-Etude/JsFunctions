// 1. Reverse a string
function reverseString(str) {
    return str.split('').reverse().join('')
}

// 2. Count characters in a string
function countCharacters(str) {
    return str.length
}

// 3. Capitalize the first letter of each word
function capitalizeWords(str) {
    return str.replace(/\b\w/g, c => c.toUpperCase())
}

// 4. Find max and min in an array
function findMax(arr) {
    return Math.max(...arr)
}

function findMin(arr) {
    return Math.min(...arr)
}

// 5. Sum of an array
function sumArray(arr) {
    return arr.reduce((acc, curr) => acc + curr, 0)
}

// 6. Filter an array based on a condition
function filterArray(arr, condition) {
    return arr.filter(condition)
}

// 7. Factorial of a number
function factorial(n) {
    if (n === 0 || n === 1) return 1
    let result = 1
    for (let i = 2; i <= n; i++) {
        result *= i
    }
    return result
}

// 8. Check if a number is prime
function isPrime(n) {
    if (n <= 1) return false
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false
    }
    return true
}

// 9. Fibonacci sequence up to n terms
function fibonacci(n) {
    const seq = [0, 1]
    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2])
    }
    return seq.slice(0, n)
}
