// Write a program that squares each element of an array using map().

// let arr = [1, 2, 3, 4];

// let square = (arr) => {
//   let result = arr.map((num) => {
//     return num * num;
//   });

//   return result;
// };


// console.log(square(arr));

// =======================================================================================

// Using Loop:
let arr = [1, 2, 3, 4];

let square = (arr) => {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * arr[i]);
  }

  return result;
};


console.log(square(arr));