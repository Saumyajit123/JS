// Write a program to sort the characters of a string alphabetically
// let sortString = (str) => {
//     let arr = str.split("");

//     for(let i=0; i<arr.length; i++){
//         for(let j=i+1; j<arr.length; j++){
//             if(arr[i] > arr[j]){
//                 let temp = arr[i];
//                 arr[i] = arr[j];
//                 arr[j] = temp;
//             }
//         }
//     }
//     return arr.join("")
// }

// console.log(sortString("Kolkata"));

// =================================================================================

// Write a program that removes all duplicate characters from a string.
// let duplicateChar = (str) => {
//     let res = "";

//     for(let i=0; i<str.length; i++){
//         if(!res.includes(str[i])) {
//             res += str[i];
//         }
//     }
//     return res;
// }

// console.log(duplicateChar("Javascript"));

// =================================================================================

// Create a program that checks whether two strings are anagrams of each other.
// let anagram = (str1, str2) => {
//     let s1 = str1.toLowerCase();
//     let s2 = str2.toLowerCase();

//     if(s1.length !== s2.length) {
//         return false;
//     }

//     let arr2 = s2.split("");       // Convert the second string into an array to manipulate it

//     for(let char of s1) {
//         let index = arr2.indexOf(char);  // Find the index of the character in the second array
//         if(index === -1) {
//             return false;
//         }
//         arr2.splice(index, 1);            // Remove the character from the second array to avoid counting it again
//     }
//     return true;
// }

// console.log(anagram("Listen", "Silent"));
// console.log(anagram("Dusty", "Study"));

// ----------------------------------------------

// let anagram = (str1, str2) => {
//     let s1 = str1.toLowerCase();
//     let s2 = str2.toLowerCase();

//     return s1.split("").sort().join("") === s2.split("").sort().join("");
// }

// console.log(anagram("Listen", "Silent"));
// console.log(anagram("Dusty", "Study"));

// =================================================================================

// Write a program to mask the last 4 digits of a phone number
// let maskPhone = (number) => {
//     let str = number.toString();
//     return str.slice(0, -4) + "****";    // Slice the string to keep all characters except the last 4, and append "****" to mask them
// }

// console.log(maskPhone(987654321));

// ===============================================================================

// Write a program that finds the longest word in a sentence.
// let longestWord = (sentence) => {
//     let words = sentence.split(" ");
//     let longest = "";

//     for(let word of words) {
//         if(word.length > longest.length) {
//             longest = word;
//         }
//     }
//     return longest;
// }

// console.log(longestWord("I would like to go home"));

// ===============================================================================

// Write a program that trims leading and trailing spaces from a string and counts the actual length.
// let getLength = str => str.trim().length;

// console.log(getLength("   JavaScript   "));

// ===================================================================================

// Write a program to convert a string into title case (every word starts with uppercase).
// let capitalFirst = (str) => {
//     return str.split(" ")
//     .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// }

// console.log(capitalFirst("hello kolkata"));

// ==================================================================================

// Write a program that checks if a given string starts and ends with the same character.
// let checkStartEnd = (str) => {
//     return str[0] === str[str.length - 1];
// }

// console.log(checkStartEnd("level"));
// console.log(checkStartEnd("kolkata"));

