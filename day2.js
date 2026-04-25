//Write a program to demonstrate how var, let, and const behave differently when declared inside a loop.

//Using VAR:
// for (var i = 0; i < 9; i++) {
//   const show = () => {
//     console.log("var:", i);
//   };
//   show();
// }

// for (var i = 0; i < 9; i++) {}
// const show = () => {              //Var is accessible outside the for loop
//   console.log("var:", i);
// };
// show();


// USING LET:
// for (let i = 0; i < 5; i++) {
//   let show =()=> {
//     console.log("let:", i);
//   }
//   show();
// }
// console.log(i)                      //Let is not accessible ouside the loop


// USING CONST:
//  for (const i of [0,1,2]) {
//   let show =()=> {
//     console.log("const:", i);
//   }
//   show();
// }

// ================================================================================================================

// let scope =()=> {
//     if(true) {
//         var a = 5      //Function scoped
//         let b = 7      //Block scoped
//     }
//     console.log(a)     //5
//     console.log(b)     //error
// }

// scope()

// ===================================================================================================

// var a = 10
// var a = 20
// console.log(a)

// let a = 10
// let a = 30
// console.log(a)

// const a = 10
// const a = 30
// console.log(a)

// ==========================================================================

// const person = {
//   name: "John",
//   age: 25
// };

// // Changing a property
// person.age = 30;

// // Adding a new property
// person.city = "New York";

// // person = {
// //     name: "Saumyajit"         //Re-assignment is not allowed in const
// // }

// console.log(person);

// =======================================================================================

// // Using var
// console.log(x); // hoisted, but value is undefined
// var x = 10;

// // Using let
// console.log(y); // error
// let y = 20;

// ========================================================================================

// let tdz = ()=> {
//     console.log(a)
//     let a = 50
// }
// tdz()

// ========================================================================================

//Demonstrate shadowing by declaring a variable inside a block that has the same name as an outer variable (with var and let).

// let x = 50;

// {
//   let x = 70;   // shadows the outer x
//   console.log("Inside block:", x);
// }

// console.log("Outside block:", x);



// var y = 60;

// {
//   var y = 70;   // affects the same variable
//   console.log("Inside block:", y);
// }

// console.log("Outside block:", y);

// ============================================================================================================

//Write a program showing the effect of hoisting in function declarations vs function expressions.
// hello()
// function hello() {
//     console.log("Hello")               //Hoisting works
// }

// // hi()
// // let hi =()=> {
// //     console.log("Hi")               //Hoisting doesn't work
// // }

// a()
// var a = function() {
//     console.log("Hello")               //Hoisting doesn't work
// }
