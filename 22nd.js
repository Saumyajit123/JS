// Write a program to split an array into chunks of size n.

// Using loop:
let arr= [1,2,3,4,5,6,7,8,9];
let size = 3;

let chunkArray = (arr,size) => {
    let res = [];
    for(let i=0; i<arr.length; i+=size) {                  // Instead iterate the i by 1, add the chunk size i.e i= 0 -> 3 -> 6
        let chunk = arr.slice(i, i+size);                  // i= 0 -> 3 -> 6     slice(0,3) -> slice(3,6) -> slice(6,9)   [1,2,3], [4,5,6], [7,8,9]
        res.push(chunk);
    }
    return res;
};

console.log(chunkArray(arr, 3));

