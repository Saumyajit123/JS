//Write a program showing the effect of hoisting in function declarations vs function expressions.
hello()
function hello() {
    console.log("Hello")               //Hoisting works
}

// hi()
// let hi =()=> {
//     console.log("Hi")               //Hoisting doesn't work
// }

a()
var a = function() {
    console.log("Hello")               //Hoisting doesn't work
}