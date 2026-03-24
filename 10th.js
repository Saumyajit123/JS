// Write a program that removes all duplicate elements from an array.

// Using Filter:
// let arr = [2,2,3,4,5,7,7,8,9,11,11,18]
// let res = arr.filter((val, index) => {
//     return arr.indexOf(val) == index;
// });

// console.log(res)

// ===========================================================================

// Using Reduce:
// let arr = [2,2,3,4,5,7,7,8,9,11,11,18];
// let res = arr.reduce((acc, cur) => {
//     if(!acc.includes(cur)) {
//         acc.push(cur)
//     }
//     return acc
// }, []);

// console.log(res);


// ===========================================================================

// Using loop:

let arr = [2,2,3,4,5,7,7,8,9,11,11,18];

let duplicate = (arr) => {
    let newArr = [];

    for(let i=0; i<arr.length; i++){
        let isDuplicate = false;                        // Used to track if the current element is already exist or not
        
        for(let j=0; j<newArr.length; j++){             // Compares the current element with the elements already stored in newArr
            if(arr[i] == newArr[j]){                    // If the match is found isduplicate becomes true
                isDuplicate = true;
                break;
            }
        }
        if(!isDuplicate){
            newArr[newArr.length] = arr[i];            // If the element is not duplicate then add it to the new array
        }
    }
    return newArr;
};

console.log(duplicate(arr));
