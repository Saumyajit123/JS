// Write a program that finds the largest of three numbers using only if-else (no Math.max).
// let largest = (a,b,c)=> {
//    let res;
//    if(a>=b && a>=c){
//     largest = a;
//    } else if(b>=a && b>=c){
//     largest = b;
//    }else{
//     largest = c;
//    }
//    return res;
// }

// console.log(largest(2,9,6));

// ===========================================================================================

// Use switch to build a simple calculator that can perform addition, subtraction, multiplication, and division.
// let calculator = (num1, num2, operator) => {
//     let result;

//     switch(operator) {

//         case "Addition":
//             result = num1 + num2;
//             break;

//         case "Subtraction":
//             result = num1 - num2;
//             break;

//         case "Multiplication":
//             result = num1 * num2;
//             break;

//         case "Division":
//             result = (num2 != 0) ? num1 / num2 : "Not divisible by 0"
//             break;

//         default:
//             result = "Invalid Operator";
//     }
//     return result;
// };

// console.log(calculator(12, 6, "Addition"));
// console.log(calculator(12, 6, "Subtraction"));
// console.log(calculator(12, 6, "Multiplication"));
// console.log(calculator(12, 6, "Division"));
// console.log(calculator(12, 0, "Division"));

// =========================================================================================

// Write a program to print all even numbers between 1 and 50 using a for loop.

// let even = ()=> {
//     for(let i=2; i<=50; i+=2){
//         console.log(i);
//     }
// }

// even();

// ============================================================================================

// Write a program to print the multiplication table of a given number using a while loop.
// let table = (n)=> {
//     let i = 1;

//     while(i <= 10){
//         console.log(n + " x " + i + " = " + (n * i));
//         i++;
//     }
// }

// table(17)

// ===========================================================================================

// Use a do-while loop to repeatedly ask the user for input until they type "exit".
// let ask = ()=> {
//     let input;

//     do {
//         input = prompt("Type something (type 'exit' to stop):");
//         console.log(input);
//     } while (input !== "exit")
// };

// ask()

// ===========================================================================================

// Write a program that iterates through an array of numbers and prints only the odd numbers using a for...of loop.
// let odd =(arr)=> {
//     for(let n of arr){
//         if(n % 2 !== 0){
//             console.log(n);
//         }
//     }
// }

// odd([1,4,3,7,8,6,5,9]);

// ============================================================================================

// Write a program to iterate through an object and print all key-value pairs using for...in.
// let printObj =(obj)=> {
//     for(key in obj) {
//         console.log(key + ":" +obj[key])
//     }
// }

// let student = {
//     name: "Sachin",
//     age: 30,
//     city: "Delhi"
// }

// printObj(student);

// ==============================================================================================

// Write a program that calculates the sum of digits of a number using a loop (e.g., 123 → 1+2+3 = 6).
// let sumDigits =(num)=> {
//     let sum = 0;
//     let str = num.toString();

//     for(let digit of str){
//         sum += Number(digit);
//     }
//     return sum;
// }

// console.log(sumDigits(456));

// =======================================================================================================


