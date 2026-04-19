// Write a program to convert a JavaScript object into a JSON string using JSON.stringify().
// let user = {
//     name: "Mayank",
//     city: "Mumbai",
//     profession: "Software Developer"
// };

// let userDetails = (obj) => JSON.stringify(obj);

// console.log(userDetails(user));

// ====================================================================================================

// Write a program to convert a JSON string into a JavaScript object using JSON.parse().
// let str = '{"name": "Mayank", "city": "Mumbai", "profession": "Software Developer"}';

// let string = (str) => {
//     try {
//         return JSON.parse(str);
//     } catch (err) {
//         console.log("Invalid JSON string", err);
//     }
// }

// console.log(string(str));

// ====================================================================================================

// Write a program that stringifies an object with nested properties and then parses it back.
// let employee = {
//   name: "Amit",
//   age: 30,
//   address: {
//     city: "Kolkata",
//     state: "West Bengal"
//   },
//   skills: ["JavaScript", "React"]
// };

// let stringifyAndParse = (obj) => {
//     try {
//         let jsonString = JSON.stringify(obj);
//         console.log("Stringified JSON:", jsonString);

//         let parsedObject = JSON.parse(jsonString);
//         console.log("Parsed Object:", parsedObject);
//     } catch (err) {
//         console.log("Error:", err);
//     }
// }

// stringifyAndParse(employee);

// =======================================================================================================

// Write a program that converts an array of objects into JSON and back to an array.
// let users = [
//   { name: "Amit", age: 30 },
//   { name: "Sneha", age: 22 },
//   { name: "Ravi", age: 28 }
// ];

// let converArray = (arr) => {
//     try {
//         let jsonString = JSON.stringify(arr);
//         console.log("Stringified JSON:", jsonString);

//         let parsedArray = JSON.parse(jsonString);
//         console.log("Parsed Array:", parsedArray);
//     } catch (err) {
//         console.log("Error:", err);
//     }
// }
// converArray(users);

// =========================================================================================================

// Write a program to store a JSON string in localStorage and retrieve it back as an object
// let user = {
//   name: "Amit",
//   age: 30,
//   city: "Kolkata"
// };

// let storeInLocalStorage = (obj) => {
//     try {
//         let jsonString = JSON.stringify(obj);
//         localStorage.setItem("user", jsonString);

//         let getString = localStorage.getItem("user");
//         let parseObj = JSON.parse(getString);
//         console.log("Get Object from LocalStorage:", parseObj);
//     } catch(err) {
//         console.log("Error:", err);
//     }
// }

// storeInLocalStorage(user);

// ==========================================================================================================

// Write a program to filter specific properties while stringifying (using replacer function in JSON.stringify).
// let user = {
//   name: "Amit",
//   age: 30,
//   city: "Kolkata",
//   country: "India"
// };

// let filterUser = (obj) => {
//     try {
//         let jsonstring = JSON.stringify(obj, (key, value) => {
//             if(key == "name" || key == "city" || key == "") {      // In JSON.stringify, the replacer function is first called for the entire object, and for that call the key is an empty string "". If we dont call this condition, then the entire object will be filtered out and we will get undefined as output.
//                 return value;
//             }
//             return undefined;         // For all other keys, we return undefined to exclude them from the resulting JSON string.
//         });
//         return jsonstring;
//     } catch(err) {
//         console.log("Error:", err);
//     }
// }
// console.log(filterUser(user));

// ==============================================================================================================

// Write a program to pretty-print a JSON string with indentation
// Arrow function to pretty-print JSON
// let jsonString = '{"name":"Amit","age":30,"city":"Kolkata"}';

// let prettyPrintJSON = (jsonStr) => {
//   try {
//     const obj = JSON.parse(jsonStr);
//     return JSON.stringify(obj, 3);    // The second parameter is a replacer function (which we are not using here, so we pass null), and the third parameter is the number of spaces to use for indentation. In this case, we are using 3 spaces for indentation.
//   } catch (error) {
//     console.log("Invalid JSON:", error);
//   }
// };

// console.log(prettyPrintJSON(jsonString));

// ===============================================================================================================

// Write a program to fetch JSON data from a variable and print values using JSON.parse().
// Arrow function to parse and print JSON values
// let jsonData = '{"name":"Amit","age":30,"city":"Kolkata"}';

// let printJSONValues = (jsonStr) => {
//   try {
//     let data = JSON.parse(jsonStr);

//     console.log("Name:", data.name);
//     console.log("Age:", data.age);
//     console.log("City:", data.city);

//   } catch (error) {
//     console.log("Invalid JSON:", error);
//   }
// };


// printJSONValues(jsonData);
