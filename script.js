//1
function sumArray(arr) {
    if (arr.length === 0) {
        return 0;
    }
    return arr[0] + sumArray(arr.slice(1));
}

console.log(sumArray([1, 2, 3, 4, 5])); 
console.log(sumArray([10, -2, 7]));     
console.log(sumArray([]));   

//2
function findMax(arr) {
    if (arr.length === 1) {
        return arr[0];
    }

    const maxOfRest = findMax(arr.slice(1));

    return arr[0] > maxOfRest ? arr[0] : maxOfRest;
}

console.log(findMax([1, 5, 3, 9, 2]));  
console.log(findMax([-10, -3, -50, -1])); 
console.log(findMax([7]));              

//3
function fibonacci(n, cache = {}) {
    if (cache[n] !== undefined) {
        return cache[n];
    }

    if (n === 0) return 0;
    if (n === 1) return 1;

    cache[n] = fibonacci(n - 1, cache) + fibonacci(n - 2, cache);

    return cache[n];
}

console.log(fibonacci(0));   
console.log(fibonacci(1));   
console.log(fibonacci(5));   
console.log(fibonacci(10));  
console.log(fibonacci(20));  
