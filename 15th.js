// Write a program to merge two arrays and remove duplicates.

let arr1 = [1,2,3,4,5];
let arr2 = [5,6,7,8,9];
let merge = arr1.concat(arr2);

let res = merge.reduce((acc,cur) => {
    if(!acc.includes(cur)) {                 //If the element does not exist in the accumulator, add it.
        acc.push(cur);
    }
    return acc;
}, []);

console.log(res);