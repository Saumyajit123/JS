//Demonstrate shadowing by declaring a variable inside a block that has the same name as an outer variable (with var and let).

let x = 50;

{
  let x = 70;   // shadows the outer x
  console.log("Inside block:", x);
}

console.log("Outside block:", x);



var y = 60;

{
  var y = 70;   // affects the same variable
  console.log("Inside block:", y);
}

console.log("Outside block:", y);
