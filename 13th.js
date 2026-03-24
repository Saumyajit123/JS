//Write a program to find the index of the first occurrence of a given element in an array.

//Using loop:
let arr = [10,40,20,30,90,70,60,30,50,60];
let el = 30;
let el1 = 60;
let index1 = -1;
let index = -1;   // Means element not found

for(let i=0; i<arr.length; i++) {
    if(arr[i] == el) {
        index = i;          
    }
    if(arr[i] == el1) {
        index1 = i;
        break;
    }
}

console.log("The index is:", index);
console.log("The index is:", index1);



// Using indexOf:
// let arr = [10,40,20,30,90,70,30,50];
// let index = arr.indexOf(30);

// console.log(index);
