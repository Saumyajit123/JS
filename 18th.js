//Write a program to count how many times each element appears in an array.

//Using Reduce:
// let arr = [1,2,3,4,2,1,3,2];

// let count = arr.reduce((acc,cur) => {
//     if(acc[cur]) {
//         acc[cur] = acc[cur] + 1;
//     }else{
//         acc[cur] = 1;
//     }
//     return acc;
// }, {});

// console.log(count);

// =====================================================================================================

// Using loop:
let arr = [1,2,3,4,2,1,3,2];

let countElement = (arr) => {
    let count = {};
    for(let i=0; i<arr.length; i++) {
        let el = arr[i];
        if(count[el]) {
            count[el] = count[el] + 1;
        } else {
            count[el] = 1;
        }
    }
    return count;
};

console.log(countElement(arr));
