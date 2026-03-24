// Write a program that finds the largest and smallest elements in an array.

// Using For loop:
let arr = [6,1,5,2,9,3]
let largest = arr[0];
let smallest = arr[0];

for(let i=0; i<arr.length; i++) {
    if(arr[i] > largest) {
        largest = arr[i]
    }
    if(arr[i] < smallest) {
        smallest = arr[i]
    }
}

console.log("Largest:", largest)
console.log("Smallest:", smallest)






// Using Sort:
// let arr = [11,6,1,5,2,9,3,4,8,16];

// arr.sort((a,b) => b-a);                   // arr = [16,11,9,8,6,5,4,3,2,1]
// let largest = arr[0]                      //set the largest element in arr[0] index i.e 16
// let smallest = arr[arr.length - 1]        //set the smallest element in arr[9] index i.e 1

// console.log("Largest:", largest)
// console.log("Smallest:", smallest)



// Using Reduce():
// let arr = [11,6,1,5,2,9,3,4,8,16];

// let res = arr.reduce((acc,cur) => {
//     return {
//         largest: cur > acc.largest ? cur : acc.largest,
//         smallest: cur < acc.smallest ? cur : acc.smallest
//     };
// }, {largest: arr[0], smallest:arr[0]});

// console.log(res);