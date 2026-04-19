// Write a program that swaps two variables using array destructuring.
// let a = 30;
// let b = 70;

// [a, b] = [b, a];
// console.log("a:", a);
// console.log("b:", b);

// =========================================================================

// Write a program that extracts the first two elements of an array and stores the rest in another array using destructuring.
// let arr = [10,20,30,40,50];
// let [a, b, ...rest] = arr;

// console.log("a:", a);
// console.log("b:", b);
// console.log("Rest:", rest);

// ===============================================================================

// Write a program to destructure nested arrays and print individual values
// let arr = [1, [2, 3], [4, [5, 6]]];

// let [a, [b, c], [d, [e, f]]] = arr;

// console.log("a:", a); 
// console.log("b:", b); 
// console.log("c:", c); 
// console.log("d:", d); 
// console.log("e:", e); 
// console.log("f:", f); 

// ===============================================================================

// Write a program that extracts specific properties (name, age) from an object using destructuring.
// let employee = {
//     name: "Arjun",
//     age: 27,
//     city: "Mumbai",
// };

// let {name, city} = employee;

// console.log("Name:", name);
// console.log("City:", city);

// =================================================================================

// Write a program that destructures an object and assigns default values if a property doesn’t exist
// let employee = {
//     name: "Rohan",
//     city: "Kolkata"
// };

// let {name, city, age = 26} = employee;

// console.log("Name:", name);
// console.log("Age:", age);
// console.log("City:", city);

// ====================================================================================

// Write a program to destructure a nested object (e.g., employee.address.city).
// let employee = {
//     name: "Amit",
//     age: 28,
//     location: {
//         city: "Kolkata",
//         state: "West Bengal"
//     },
// };

// let empDetails = ({name, location: {state}}) => {
//     console.log("Name:", name);
//     console.log("State:", state);
// }

// empDetails(employee);

// =========================================================================================

// Write a function that accepts an object and uses parameter destructuring to print selected fields
// let user = {
//     name: "Amit",
//     city: "Indore"
// }

// let userDetails = ({name, city}) => {
//     console.log("Name:", name);
//     console.log("City:", city);
// }

// userDetails(user);

// ==========================================================================================

// Write a program to swap keys and values in an object using object destructuring
// let user = {
//     name: "Ranjan",
//     city: "Mysore",
//     country: "India"
// };

// let userDetails = (obj) => {
//     let swap = {};
//     for(let [key, value] of Object.entries(obj)) {  // Object.entries() method returns an array of a given object's own enumerable string-keyed property [key, value] pairs.
//         swap[value] = key;
//     }
//     return swap;
// }

// console.log(userDetails(user));
