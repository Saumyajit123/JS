// Write a program that sorts an array of numbers in ascending and descending order.

//Using Loop:
// let arr = [3,7,2,9,6,1,8,5,4];

// for(let i=0; i<arr.length; i++) {
//     for(let j=i+1; j<arr.length; j++) {
//         if(arr[i] > arr[j]) {           //If the left value is greater than the right value, then swap it
//             let temp = arr[i];          //Swap process
//             arr[i] = arr[j];
//             arr[j] = temp;
//         }
//     }
// }

// console.log("Ascending:", arr);

// let arr = [3,7,2,9,6,1,8,5,4];

// for(let i=0; i<arr.length; i++) {
//     for(let j=i+1; j<arr.length; j++) {
//         if(arr[i] < arr[j]) {           //If the left value is smaller than the right value, then swap it
//             let temp = arr[i];          //Swap process
//             arr[i] = arr[j];
//             arr[j] = temp;
//         }
//     }
// }

// console.log("Descending:", arr);

//Using Reduce:
// let arr = [5,2,9,1,7];

// let asc = arr.reduce((acc,cur) => {
//     let index = acc.findIndex((el)=> 
//         cur < el;                               //Check if the current value is less than the element
//     )

//     if(index == -1) {
//         acc.push(cur);                 
//     }
//     // else {
//     //     acc.splice(index, 0, cur);    //If the condition satisfies it will insert the current value instead of the element at that position
//     // }
//     return acc;
// }, []);
// console.log("Ascending:", asc);

// let arr = [5,2,9,1,7];

// let des = arr.reduce((acc,cur) => {
//     let index = acc.findIndex(
//         el => cur > el                //Check if the current value is greater than the element
//     );

//     if(index == -1) {
//         acc.push(cur);                 
//     }else {
//         acc.splice(index, 0, cur);    //If the condition satisfies it will insert the current value instead of the element at that position
//     }
//     return acc;
// }, []);
// console.log("Descending:", des);

// let arr = [1,7,4,9,2,5];

// let asc = arr.reduce((acc,cur) => {
//     let a = acc.findIndex((el) => 
//       cur < el    
//     )
//     if(a == -1) {
//         acc.push(cur)
//     }
//     else {
//         acc.splice(a, 0, cur)
//     }

//     return acc;
    
// }, [])

// console.log(asc)

// Dry Run:
//[4,2,5,8,9]
// acc = []
// cur =[4,2,5,8,9]

//4 < []
//a == -1   no data found
 //[4]

 //2 < [4]
 //[2,4]

 // [1]
 // 7 < 1

//  [1,7]
 // 4
// 4 < 7

//9
// 9 < 4

// ========================================================================================================================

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

// Using loop:
// let arr = [1,2,3,4,2,1,3,2];

// let countElement = (arr) => {
//     let count = {};
//     for(let i=0; i<arr.length; i++) {
//         let el = arr[i];
//         if(count[el]) {
//             count[el] = count[el] + 1;
//         } else {
//             count[el] = 1;
//         }
//     }
//     return count;
// };

// console.log(countElement(arr));

// ===========================================================================================================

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

// Using loop:
// let arr = [1, [2, [3]]];

// let flatten = (arr) => {
//     let res = [];

//     for(let i=0; i<arr.length; i++) {
//         if(Array.isArray(arr[i])) {
//             res = res.concat(flatten(arr[i]));
//         } else {
//             res.push(arr[i]);
//         }
//     }
//     return res;
// };

// console.log(flatten(arr));


// [1,[2,[3]]]

// acc=[] cur=1    
// acc=[1]

// cur=[2,[3]]
// acc=[1,2]

// cur=[3]
// acc=[1,2,3]

// =================================================================================================

// Write a program to rotate an array by k positions to the right.

// Using Loop
// let arr = [1,2,3,4,5,6,7];

// let rotate = (arr,k) => {
//     let n = arr.length;
//     k = k % n;

//     for(let i=n-k; i<n; i++){
//         let last = arr.pop();
//         arr.unshift(last);
//     }
//     return arr;
// }

// console.log(rotate(arr,3));


// 3 % 7 = 3

// [1,2,3,4,5,6]
// [7,1,2,3,4,5,6]

// [7,1,2,3,4,5]
// [6,7,1,2,3,4,5]

// [6,7,1,2,3,4]
// [5,6,7,1,2,3,4]


// ===================================================================================================

// Write a program that finds the intersection of two arrays.

// Using Filter:
// let arr1 = [1,2,3,4,5];
// let arr2 = [4,5,6,7,8];

// let intersect = arr1.filter((val) => {
//     return arr2.includes(val);                      // Check if the same value is present in arr2 or not, if present then filter out the values
// });

// console.log(intersect);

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

// =======================================================================================================================

// Write a program to split an array into chunks of size n.

// Using loop:
// let arr= [1,2,3,4,5,6,7,8,9];
// let size = 3;

// let chunkArray = (arr,size) => {
//     let res = [];
//     for(let i=0; i<arr.length; i+=size) {                  // Instead iterate the i by 1, add the chunk size i.e i= 0 -> 3 -> 6
//         let chunk = arr.slice(i, i+size);                  // i= 0 -> 3 -> 6     slice(0,3) -> slice(3,6) -> slice(6,9)   [1,2,3], [4,5,6], [7,8,9]
//         res.push(chunk);
//     }
//     return res;
// };

// console.log(chunkArray(arr, 3));

// ============================================================================================================================

// Write a program that squares each element of an array using map().

// let arr = [1, 2, 3, 4];

// let square = (arr) => {
//   let result = arr.map((num) => {
//     return num * num;
//   });

//   return result;
// };


// console.log(square(arr));

// Using Loop:
// let arr = [1, 2, 3, 4];

// let square = (arr) => {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     result.push(arr[i] * arr[i]);
//   }

//   return result;
// };


// console.log(square(arr));

// =========================================================================================================

// Write a program to check if all elements in an array are unique.

// Using Loop:
// let arr = [1,2,3,4,5,2,7];

// let unique = (arr) => {
//     for(let i=0; i<arr.length; i++){
//         for(j=i+1; j<arr.length; j++){
//             if(arr[i] == arr[j]){
//                 return false;
//             }
//         }
//     }
//     return true;
// };

// console.log(unique(arr));

// ==============================================================================================================