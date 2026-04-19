// Write a named function that checks whether a string is a palindrome or not.
// let palindrome =(str)=> {
//     let reverse = "";                            // Initialize an empty string to store the reversed version of the input string
//     for(let i = str.length - 1; i >= 0; i--){     // Loop through the input string in reverse order, starting from the last character and moving towards the first character
//         reverse += str[i];                      // Append each character to the 'reverse' string, effectively building the reversed version of the input string
//     }
//     if(str == reverse){                         // Compare the original input string with the reversed string. If they are the same, it means the input string is a palindrome.
//         return "Palindrome";
//     }else{
//         return "not Palindrome";
//     }
// }

// console.log(palindrome("racecar"));
// console.log(palindrome("Hello"));
// console.log(palindrome("madam"));

// =========================================================================================

// Create an arrow function that returns the factorial of a given number.   
// let factorial = n => (n <= 1 ? 1 : n * factorial(n-1));
// console.log(factorial(4));

// =========================================================================================

// Write an anonymous function that sorts an array of numbers in ascending order.
// let asc = (arr)=> {
//     for(let i=0; i<arr.length; i++){
//         for(let j=i+1; j<arr.length; j++){
//             if(arr[i] > arr[j]){
//                 let temp = arr[i];
//                 arr[i] = arr[j];
//                 arr[j] = temp;
//             }
//         }
//     }
//     return arr;
// }

// console.log(asc([5,6,2,8,1]));
// console.log(asc([3,2,9,7,1]));

// ===========================================================================================

// Create a higher-order function that takes another function as input and executes it 3 times.
// let HOF = (callback) => {
//     for(let i=0; i<3; i++){
//         callback()
//     }
// }

// HOF(()=> console.log("Hello"));

// ===============================================================================================

// Write a program where a function returns another function that adds a specific number to its argument (closure).

// ================================================================================================

// Demonstrate first-class functions by storing multiple functions in an array and calling them one by one.
// let firstclassFn = [
//     () => console.log("A"),
//     () => console.log("B"),
//     () => console.log("C"),
// ];

// firstclassFn.forEach(fn => fn());

// =================================================================================================

// Write a function that takes two numbers and a callback function, and applies the callback to those numbers (e.g., addition, subtraction).
// let calc = (a, b, callback) => {
//     return callback(a, b);      
// }

// // Callbacks
// let addition = (x, y) => x + y;
// let subtraction = (x, y) => x - y;

// console.log(calc(10, 15, addition));
// console.log(calc(25, 4, subtraction));

// ===================================================================================================

// Create a program where you use a default parameter to calculate compound interest (default interest rate if not provided).
// let compoundInterest =(p,t,r=5)=> {
//     return p * Math.pow((1 + r/100), t) - p;
// }

// console.log(compoundInterest(20000, 3));
// console.log(compoundInterest(20000, 3, 10));