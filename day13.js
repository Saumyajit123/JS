// Write a function that takes an unknown number of arguments using the rest parameter and returns their sum.
// let sum = (...num) => {
//     return num.reduce((total, numbers) => total + numbers, 0);
// }

// console.log(sum(5,8,24));

// ===========================================================================================================

// Write a function that finds the maximum number from an array using the spread operator.
// let findmax = (arr) => {
//     return Math.max(...arr);
// }
// console.log(findmax([5,8,24,3,9]));
// --------------------------------------------------------
// let findMax = (arr) => {
//     let [max, ...rest] = arr;
//     for(let num of rest) {
//         if(num > max) {
//             max = num;
//         }
//     }
//     return max;
// }
// console.log(findMax([5,8,24,8,1,9]));

// ===============================================================================================================

// Write a program that merges two arrays using the spread operator.
// let mergeArr = (arr1, arr2) => {
//     return [...arr1, ...arr2];
// }
// console.log(mergeArr([1,2,3], [4,5,6]));

// =========================================================================

// Write a program that copies an object using the spread operator (deep vs shallow copy case).
// // Shallow Copy:
// let a = {
//     name: "Saumyajit",
//     address: "Sonarpur",
//     hobbies: {
//         one: "Cricket",
//         second: "Chess",
//     }
// }

// // let b = {...a}    
// let b = Object.assign({}, a);                           // Does the same job as spread operator

// b.name ="Swarnendu";
// b.hobbies.one = "Gaming";

// console.log(b);
// console.log(a);
// ---------------------------------------------------------------------------------
//  Deep Copy:
// let a = {
//     name: "Saumyajit",
//     address: "Sonarpur",
//     hobbies: {
//         one: "Cricket",
//         second: "Chess",
//     }
// }

// // let b = JSON.parse(JSON.stringify(a));
// let b = structuredClone(a)                         // Does the same job as JSON deep copy

// b.name ="Swarnendu";
// b.hobbies.one = "Gaming";

// console.log(b);
// console.log(a);

// ==================================================================================================

// Write a function with rest parameters that calculates the average of any number of inputs.
// let average = (...num) => {
//     let sum = num.reduce((total, numbers) => total + numbers, 0);
//     return sum / num.length;
// }
// console.log(average(6,3,8,9,2));

// ===================================================================================================

// Write a program that combines multiple objects into one using the spread operator
// let combinedObj = (...objects) => {
//     return {...objects.reduce((acc, curr) => ({...acc, ...curr}), {})}     // This will merge all objects into a single object
// }

// let o1 = {name: "Abhishek"};
// let o2 = {company: "Microsoft"};
// let o3 = {age: 29};
// let o4 = {city: "Bangalore"};

// console.log(combinedObj(o1, o2, o3, o4));

// =================================================================================================

// Write a program to remove duplicate values from an array using spread and Set.
// let removeduplicate = (arr) => {
//     return [...new Set(arr)];
// }
// console.log(removeduplicate([1,2,7,3,4,4,6,7,9,9,5]));
// console.log(removeduplicate(["A","B","C","D","E"]));

// =================================================================================================

// Write a program where you pass extra arguments to a function and collect unused ones using rest parameters.
// let rest = (a, b, ...args) => {
//     console.log("1st:", a);
//     console.log("2nd:", b);
//     console.log("args:", args);
// }
// console.log(rest(10,20,30,40,50,60,70));

// ======================================================================================================