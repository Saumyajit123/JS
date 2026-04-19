// Write a program to check if a number is odd or even without using the modulus operator (%).
// let oddEven = (num) => {
//   let half = num / 2;
//   let int = 0;                      //Initiallly the quotient is taken as 0

//   for (let i = 0; i <= half; i++) {
//     int = i;
//   }

//   if (int * 2 == num) {
//     return "Even";
//   } else {
//     return "Odd";
//   }
// };

// console.log(oddEven(56));
// console.log(oddEven(77));

// ==============================================================================================

// // Use the ternary operator to classify a student’s grade based on their score.
// let grade = (score) => {
//     return (score >= 90) ? "O":
//            (score >= 80) ? "A":
//            (score >= 70) ? "B":
//            (score >= 60) ? "C":
//            (score >= 50) ? "D":
//            (score >= 40) ? "E":
//            "F"
// }

// console.log(grade(45));
// console.log(grade(78));
// console.log(grade(63));
// console.log(grade(97));
// console.log(grade(56));
// console.log(grade(84));
// console.log(grade(28));

// ==================================================================================

// Demonstrate the difference between == and === by comparing variables of different data types.
// let a = 5;        
// let b = "5";      
// let c = true;     
// let d = 1;        

// console.log(a == b);   
// console.log(a === b);  

// console.log(c == d);   
// console.log(c === d);  

// console.log(null == undefined);  
// console.log(null === undefined); 

// =====================================================================================

// Write a program that swaps two numbers without using a third variable, only using arithmetic operators.
// let a = 10;
// let b = 20;

// a = a + b;
// b = a - b;
// a = a - b;

// console.log("a :", a);
// console.log("b :", b);

// ======================================================================================

// Use logical operators to check if a year is a leap year or not.
// let leapYear =(year)=> {
//     if((year % 4 == 0 && year % 100 !== 0) || (year % 400 == 0)){
//         console.log(year + " is leap year");
//     } else {
//         console.log(year + " is not leap year");
//     }
// }

// leapYear(2024);
// leapYear(2026);
// leapYear(2028);

// =======================================================================================

// Demonstrate the use of the nullish coalescing operator (??) with multiple fallback values.

// ==========================================================================================

// Write a program that uses bitwise operators to check if a given number is a power of 2.

// ==============================================================================================

// Write a program that calculates the area of a rectangle only if both length and breadth are greater than 0, using short-circuit evaluation (&&).
let rectangle =(l,b)=> {
    let area = (l > 0 && b > 0) && (l * b);  
    return area || "Invalid input";
}

console.log(rectangle(5,6));
console.log(rectangle(-5,6));
