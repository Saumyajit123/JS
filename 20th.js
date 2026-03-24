// Write a program to rotate an array by k positions to the right.

// Using Loop
let arr = [1,2,3,4,5,6,7];

let rotate = (arr,k) => {
    let n = arr.length;
    k = k % n;

    for(let i=n-k; i<n; i++){
        let last = arr.pop();
        arr.unshift(last);
    }
    return arr;
}

console.log(rotate(arr,3));


// 3 % 7 = 3

// [1,2,3,4,5,6]
// [7,1,2,3,4,5,6]

// [7,1,2,3,4,5]
// [6,7,1,2,3,4,5]

// [6,7,1,2,3,4]
// [5,6,7,1,2,3,4]
