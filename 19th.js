// Write a program to flatten a nested array (e.g., [1, [2, [3]]] → [1,2,3]).

// Using Reduce:
// let arr = [1, [2, [3]]];

// let flatten = (arr) => {
//     return arr.reduce((acc,cur) => {
//         if(Array.isArray(cur)) {                               //Checks if the value is array or not
//             return acc.concat(flatten(cur));                   // If it is array then concat the value in the accumulator
//         }else{
//             return acc.concat(cur);                            //If it is not just put the value in the accumulator
//         }
//     }, []);
// };

// console.log(flatten(arr));

// ==========================================================================================================

// Using loop:
let arr = [1, [2, [3]]];

let flatten = (arr) => {
    let res = [];

    for(let i=0; i<arr.length; i++) {
        if(Array.isArray(arr[i])) {
            res = res.concat(flatten(arr[i]));
        } else {
            res.push(arr[i]);
        }
    }
    return res;
};

console.log(flatten(arr));


// [1,[2,[3]]]

// acc=[] cur=1    
// acc=[1]

// cur=[2,[3]]
// acc=[1,2]

// cur=[3]
// acc=[1,2,3]