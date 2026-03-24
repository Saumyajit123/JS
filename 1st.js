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
 for (const i of [0,1,2]) {
  let show =()=> {
    console.log("const:", i);
  }
  show();
}