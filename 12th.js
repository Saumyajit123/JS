//Write a program to find the sum and average of all numbers in an array.

//Using for loop:
let arr = [10,20,30,40,50]
let sum = 0;

for(let i=0; i<arr.length; i++) {
    sum += arr[i];
}
let avg = sum / arr.length;

console.log(sum);
console.log(avg);





//Using Reduce:
// let arr = [10,20,30,40,50];
// let sum = arr.reduce((acc,cur) => acc + cur, 0);
// let avg = sum / arr.length;

// console.log(sum);
// console.log(avg);