// Create a program to reverse an array without using reverse() method.

// Using Reduce():
// let arr = [1,2,3,4,5,6,7];
// let res = arr.reduce((acc,cur) => {
//     acc.unshift(cur)                   //7 <-- 6 <-- 5 <-- 4 <-- 3 <-- 2 <-- 1   => [1], [2,1], [3,2,1], [4,3,2,1], [5,4,3,2,1], [6,5,4,3,2,1], [7,6,5,4,3,2,1]
//     return acc;
// }, [])

// console.log(res);




// Using For loop:
let arr = [1,2,3,4,5,6,7];
let res = [];

for(let i=arr.length-1; i>=0; i--) {
    res.push(arr[i]);
}

console.log(res);
