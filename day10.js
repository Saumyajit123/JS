// Write a program to create an array of objects representing students with name and marks, and print only the names of students who scored more than 50.
// let students = [
//   { name: "Alice", marks: 45 },
//   { name: "Bob", marks: 55 },
//   { name: "Charlie", marks: 60 },
//   { name: "David", marks: 40 },
// ];

// let result = students
//     .filter(student => student.marks > 50)
//     .map(student => student.name);

// console.log(result);

// ========================================================================================

// Write a program that sorts an array of objects by a specific property (e.g., age).
// let people = [
//   { name: "Rahul", age: 25 },
//   { name: "Anita", age: 30 },
//   { name: "Suman", age: 22 },
//   { name: "Riya", age: 28 }
// ];

// people.sort((a, b) => a.age - b.age);

// console.log(people);

// =========================================================================================
// let students = [
//   { name: "Rahul", marks: 45 },
//   { name: "Anita", marks: 78 },
//   { name: "Suman", marks: 55 },
//   { name: "Riya", marks: 30 },
//   { name: "Arjun", marks: 90 }
// ];

// let topStudent = students[0];

// for(let i=1; i<students.length; i++) {
//     if(students[i].marks > topStudent.marks) {
//         topStudent = students[i];
//     }
// }

// console.log(topStudent);

// =========================================================================================
// Write a program to group an array of objects by a property (e.g., group employees by department).
// const employees = [
//   { name: "Rahul", department: "IT" },
//   { name: "Anita", department: "HR" },
//   { name: "Suman", department: "IT" },
//   { name: "Riya", department: "Finance" },
//   { name: "Arjun", department: "HR" }
// ];

// let groupedEmployees = employees.reduce((acc, emp) => {
//     if(!acc[emp.department]) {
//         acc[emp.department] = [];
//     }
//     acc[emp.department].push(emp);
//     return acc;
// }, {})

// console.log(groupedEmployees);

// =============================================================================================================

// Write a program that finds the average marks of all students in an array of objects.
// let students = [
//   { name: "Rahul", marks: 45 },
//   { name: "Anita", marks: 78 },
//   { name: "Suman", marks: 55 },
//   { name: "Riya", marks: 30 },
//   { name: "Arjun", marks: 90 }
// ];

// let total = 0;

// for (let i = 0; i < students.length; i++) {
//   total += students[i].marks;             
// }

// let average = total / students.length;

// console.log("Average Marks:", average);

// =============================================================================================================
// Write a program that filters out employees earning less than a certain salary from an array of employee objects.
// let employees = [
//   { name: "Rahul", salary: 50000 },
//   { name: "Anita", salary: 75000 },
//   { name: "Suman", salary: 60000 },
//   { name: "Riya", salary: 45000 },
//   { name: "Arjun", salary: 80000 }
// ];

// let earnigsFiltered = employees.filter(emp => emp.salary > 60000);

// console.log(earnigsFiltered);

// ==============================================================================================================

// Write a program that updates the age of a person in an array of objects, given their name.
// let people = [
//   { name: "Rahul", age: 25 },
//   { name: "Anita", age: 30 },
//   { name: "Suman", age: 22 }
// ];

// let updateAge = (arr, name, newAge) => {
//     return arr.map(person => {
//         if(person.name == name) {           // If the name matches, return a new object with the updated age
//             return {...person, age: newAge}  // This creates a new object with all properties of person, but with age updated to newAge
//         }
//         return person;
//     });
// }

// let updatedata = updateAge(people, "Suman", 26);
// console.log(updatedata);

// ==============================================================================================================

// Write a program that checks if all products in an array of objects are in stock (inStock = true).
// let products = [
//   { name: "Laptop", inStock: true },
//   { name: "Phone", inStock: false },
//   { name: "Tablet", inStock: true }
// ];

// let Stock = products.every(product => product.inStock);

// console.log(Stock);

