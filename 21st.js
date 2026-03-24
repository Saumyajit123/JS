// Write a program that finds the intersection of two arrays.

// Using Filter:
// let arr1 = [1,2,3,4,5];
// let arr2 = [4,5,6,7,8];

// let intersect = arr1.filter((val) => {
//     return arr2.includes(val);                      // Check if the same value is present in arr2 or not, if present then filter out the values
// });

// console.log(intersect);

// ====================================================================================================================

// Using Loop:
// let arr1 = [1,2,3,4,5];
// let arr2 = [4,5,6,7,8];

// let result = () => {
//     let intersect = [];

//     arr1.forEach((value1) => {
//         arr2.forEach((value2) => {
//             if(value1 == value2){
//                 intersect.push(value1);
//             }
//         });
//     });
//     return intersect;
// };

// console.log(result());
