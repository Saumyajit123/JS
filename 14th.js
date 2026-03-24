//Write a program that joins all elements of an array into a single string separated by commas.

let arr = ["I", "am", "a", "good", "boy"];
let res = "";

for (let i = 0; i < arr.length; i++) {
  res = res + " " + " " + arr[i];
}

console.log(res);
