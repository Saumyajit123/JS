// Write a program to display the current date in dd-mm-yyyy format
// let currentDate = () => {
//     let date = new Date();
//     return date.getDate() + "-" + (date.getMonth() + 1) + "-" + date.getFullYear();
// }

// console.log(currentDate());

// =============================================================================================

// Write a program that calculates the number of days left until New Year

// =============================================================================================

// Write a program to find the difference in days between two given dates
// let dateDiff = (date1, date2) => {
//     let firstDate = new Date(date1);
//     let secondDate = new Date(date2);

//     let diff = Math.abs(secondDate - firstDate);       // Math.abs() is used to get the absolute value of the difference, which means it will return a positive number regardless of the order of the dates. This is important because we want to calculate the number of days between two dates without worrying about which one comes first.
//     let days = diff / (1000 * 60 * 60 * 24);           // The difference in milliseconds is divided by the number of milliseconds in a day (1000 milliseconds/second * 60 seconds/minute * 60 minutes/hour * 24 hours/day) to convert the difference from milliseconds to days.
//     return days;
// }

// console.log(dateDiff("2025-04-24", "2026-04-24"));

// ===================================================================================================

// Write a program that extracts the current hour and prints whether it’s AM or PM

// let time = () => {
//     let date = new Date();
//     let hour = date.getHours();

//     if(hour > 12) {
//         console.log(hour + "AM");
//     } else {
//         console.log(hour + "PM");
//     }
// }

// time();

// ===================================================================================================

// Write a program that generates a random number between 1 and 100 using number methods.
// let randomNo = () => {
//     return Math.floor(Math.random() * 100) + 1;   // Math.random() generates a random decimal number between 0 (inclusive) and 1 (exclusive). By multiplying it by 100, we get a random decimal number between 0 and 100. Then, by using Math.floor(), we round it down to the nearest whole number, which gives us a random integer between 0 and 99. Finally, by adding 1, we adjust the range to be between 1 and 100.
// }

// console.log(randomNo());

// ===================================================================================================

// Write a program that rounds a decimal number to 2 places using toFixed()
// let roundedDecimal = (num) => {
//     return num.toFixed(2);          // toFixed(2) rounds the number to 2 decimal places.
// }

// console.log(roundedDecimal(45.333333));

// ===================================================================================================

// Write a program to check if a given number is an integer using a built-in method
// let checkInt = (num) => {
//     if(Number.isInteger(num)) {
//         console.log(num + " is an integer");
//     } else {
//         console.log(num + " is not an integer");
//     }
// }

// console.log(checkInt(45));
// console.log(checkInt(78.43));

// =====================================================================================================

// Write a program to convert a string "123.45" into a number and round it down using Math.floor()
// let convertNum = (str) => {
//     let num = Number(str);
//     return Math.floor(num);
// };

// console.log(convertNum("123.45"));
