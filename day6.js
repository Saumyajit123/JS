// Write a program to check whether a given string is a palindrome using built-in string methods.
// let palindrome = (str) => {
//     return str == str.split("").reverse().join("");
// }

// console.log(palindrome("racecar"));
// console.log(palindrome("hello"));
// console.log(palindrome("madam"));

// ====================================================================================================

// Create a program that counts the number of vowels and consonants in a string.
// let vowelConsonent = (str) => {
//     let vowels = "aeiou";

//     let result = str.toLowerCase().split("").reduce((acc, char) => {
//         if(char >= "a" && char <= "z") {
//             if(vowels.includes(char)) {
//                 acc.vowels++;
//             } else {
//                 acc.consonents++
//             }
//         }
//         return acc;
//     }, {vowels: 0, consonents: 0});
//     return result;
// }

// let output = vowelConsonent("Hello Kolkata");
// console.log("Vowels:", output.vowels);
// console.log("Consonents:", output.consonents);

// ===========================================================================================================

// Write a program that reverses a string without using loops (only string methods).
// let reverse = (str) => {
//     return str.split("").reverse().join("");
// }

// console.log(reverse("Kolkata"));

// ==========================================================================================

// Use slice() and substring() to extract the middle 3 characters of a given string.
// let extract = (str) => {
//     let mid = Math.floor(str.length / 2);
//     return str.slice(mid-1, mid+2)
// }

// console.log(extract("Kolkata"));

// ----------------------------------------------------------------

// let extract = (str) => {
//     let mid = Math.floor(str.length / 2);
//     return str.substring(mid-1, mid+2)
// }

// console.log(extract("Kolkata"));

// ================================================================================================

// Write a program that replaces all spaces in a sentence with -
// let replace = (str) => {
//     return str.split(" ").join("-");
// }

// console.log(replace("Hello Kolkata"));

// ================================================================================================

// Write a program that capitalizes the first letter of every word in a sentence.
// let capitalFirst = (str) => {
//     return str.split(" ")
//     .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// }

// console.log(capitalFirst("hello kolkata"));

// =====================================================================================================

// Write a program to check if one string is a substring of another using includes().
// let substring = (main, sub) => {
//     return main.includes(sub);
// }

// console.log(substring("Hello world", "world"));
// console.log(substring("Hello world", "kolkata"));

// ============================================================================================

// Write a program to count how many times a specific word occurs in a paragraph using split()
// let occurence = (para, word) => {
//     let parts = para.split(word);  // Split the paragraph into parts based on the specific word
//     return parts.length - 1;       // The number of occurrences is one less than the number of parts
// }

// let paragraph = "The quick brown fox jumps over the lazy dog. The dog was not happy.";
// console.log(occurence(paragraph, "dog"));

// =======================================================================================================