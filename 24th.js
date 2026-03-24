// Write a program to check if all elements in an array are unique.

// Using Loop:
let arr = [1,2,3,4,5,2,7];

let unique = (arr) => {
    for(let i=0; i<arr.length; i++){
        for(j=i+1; j<arr.length; j++){
            if(arr[i] == arr[j]){
                return false;
            }
        }
    }
    return true;
};

console.log(unique(arr));
