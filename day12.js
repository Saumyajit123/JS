// Write a program to create an object car with properties and a method that prints this.brand
// let car = {
//     brand: "Hyundai",
//     model: "i10",
//     year: 2014,
//     brandview: function() {
//         console.log(this.brand);
//     }
// }
// car.brandview();

// ==================================================================================================

// Write a program to demonstrate how this behaves differently in a normal function vs an arrow function
// let car = {
//     brand: "Tata",
//     model: "Nexon",
//     year: 2021,

//     normal: function() {
//         console.log(this.brand);
//     },

//     arrow: () => {
//         console.log(this.model);
//     }
// }
// car.normal();
// car.arrow();

// ===============================================================================================================

// Create an object person with a method greet(), then borrow that method into another object using call().
// let person1 = {
//     name: "Akash",
//     greet: function() {
//         console.log("Hello I am", this.name);
//     }
// };

// let person2 = {
//     name: "Deep"
// }

// person1.greet.call(person2);

// ===============================================================================================================

// Write a program where you pass multiple arguments to a method using apply().
// let user = {
//     fullname: function(city, country) {
//         console.log("Hello I am " + this.name + " from " + city + ", " + country);
//     }
// }

// let person = {
//     name: "Akash"
// }

// user.fullname.apply(person, ["Kolkata", "India"]);

// ===============================================================================================================

// Create a function that uses bind() to permanently bind this to a specific object
// let car = {
//     brand: "Tata Nexon",
// }

// function person() {
//     console.log("Hello I have " + this.brand + " car.");
// }

// let bindCar = person.bind(car);
// bindCar();

// ==============================================================================================================

// Write a program where a function defined outside an object is borrowed by multiple objects using call().
// function intro(city) {
//     console.log("Hi, my name is " + this.name + " and I live in " + city);
// }

// let user1 = {
//     name: "Saumyajit"
// }
// let user2 = {
//     name: "Swarnendu"
// }
// let user3 = {
//     name: "Akash"
// }

// intro.call(user1, "Kolkata");
// intro.call(user2, "Mysore");
// intro.call(user3, "Indore");

// =============================================================================================================

// Write a program to demonstrate losing this inside a setTimeout() function and fix it using bind().
// let person = {
//     name: "Peter Parkar",
//     greet: function() {
//         setTimeout(function() {
//             console.log("Hello my name is " +this.name);
//         }.bind(this), 1000)
//     }
// };

// person.greet();

// =============================================================================================================

// Create an object method that uses this and test it when assigned to a variable (to show undefined behavior without bind).
// let person = {
//     name: "Tony Stark",
//     greet: function() {
//         console.log("Hello my name is " + this.name);
//     }
// };

// // let hello = person.greet;
// let hello = person.greet.bind(person);
// hello();