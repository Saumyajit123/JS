// Write a program that finds the largest and smallest elements in an array.

// Using For loop:
// let arr = [6,1,5,2,9,3]
// let largest = arr[0];
// let smallest = arr[0];

// for(let i=0; i<arr.length; i++) {
//     if(arr[i] > largest) {
//         largest = arr[i]
//     }
//     if(arr[i] < smallest) {
//         smallest = arr[i]
//     }
// }

// console.log("Largest:", largest)
// console.log("Smallest:", smallest)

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

// =======================================================================================

// Write a program that removes all duplicate elements from an array.

// Using Filter:
// let arr = [2,2,3,4,5,7,7,8,9,11,11,18]
// let res = arr.filter((val, index) => {
//     return arr.indexOf(val) == index;
// });

// console.log(res)

// Using Reduce:
// let arr = [2,2,3,4,5,7,7,8,9,11,11,18];
// let res = arr.reduce((acc, cur) => {
//     if(!acc.includes(cur)) {
//         acc.push(cur)
//     }
//     return acc
// }, []);

// console.log(res);

// Using loop:

// let arr = [2,2,3,4,5,7,7,8,9,11,11,18];

// let duplicate = (arr) => {
//     let newArr = [];

//     for(let i=0; i<arr.length; i++){
//         let isDuplicate = false;                        // Used to track if the current element is already exist or not
        
//         for(let j=0; j<newArr.length; j++){             // Compares the current element with the elements already stored in newArr
//             if(arr[i] == newArr[j]){                    // If the match is found isduplicate becomes true
//                 isDuplicate = true;
//                 break;
//             }
//         }
//         if(!isDuplicate){
//             newArr[newArr.length] = arr[i];            // If the element is not duplicate then add it to the new array
//         }
//     }
//     return newArr;
// };

// console.log(duplicate(arr));

// ==============================================================================================================

// Create a program to reverse an array without using reverse() method.

// Using Reduce():
// let arr = [1,2,3,4,5,6,7];
// let res = arr.reduce((acc,cur) => {
//     acc.unshift(cur)                   //7 <-- 6 <-- 5 <-- 4 <-- 3 <-- 2 <-- 1   => [1], [2,1], [3,2,1], [4,3,2,1], [5,4,3,2,1], [6,5,4,3,2,1], [7,6,5,4,3,2,1]
//     return acc;
// }, [])

// console.log(res);

// Using For loop:
// let arr = [1,2,3,4,5,6,7];
// let res = [];

// for(let i=arr.length-1; i>=0; i--) {
//     res.push(arr[i]);
// }

// console.log(res);

// ==================================================================================================

//Write a program to find the sum and average of all numbers in an array.

//Using for loop:
// let arr = [10,20,30,40,50]
// let sum = 0;

// for(let i=0; i<arr.length; i++) {
//     sum += arr[i];
// }
// let avg = sum / arr.length;

// console.log(sum);
// console.log(avg);

//Using Reduce:
// let arr = [10,20,30,40,50];
// let sum = arr.reduce((acc,cur) => acc + cur, 0);
// let avg = sum / arr.length;

// console.log(sum);
// console.log(avg);

// ====================================================================================================

//Write a program to find the index of the first occurrence of a given element in an array.

//Using loop:
// let arr = [10,40,20,30,90,70,60,30,50,60];
// let el = 30;
// let el1 = 60;
// let index1 = -1;
// let index = -1;   // Means element not found

// for(let i=0; i<arr.length; i++) {
//     if(arr[i] == el) {
//         index = i;          
//     }
//     if(arr[i] == el1) {
//         index1 = i;
//         break;
//     }
// }

// console.log("The index is:", index);
// console.log("The index is:", index1);

// Using indexOf:
// let arr = [10,40,20,30,90,70,30,50];
// let index = arr.indexOf(30);

// console.log(index);

// =========================================================================================================

//Write a program that joins all elements of an array into a single string separated by commas.

// let arr = ["I", "am", "a", "good", "boy"];
// let res = "";

// for (let i = 0; i < arr.length; i++) {
//   res = res + " " + " " + arr[i];
// }

// console.log(res);

// ============================================================================================================

// Write a program to merge two arrays and remove duplicates.

// let arr1 = [1,2,3,4,5];
// let arr2 = [5,6,7,8,9];
// let merge = arr1.concat(arr2);

// let res = merge.reduce((acc,cur) => {
//     if(!acc.includes(cur)) {                 //If the element does not exist in the accumulator, add it.
//         acc.push(cur);
//     }
//     return acc;
// }, []);

// console.log(res);

// ===================================================================================================================

// Write a program to find all even numbers from an array using filter().

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// let even = arr.filter((num) => {
//   return num % 2 == 0;
// });

// console.log(even);
