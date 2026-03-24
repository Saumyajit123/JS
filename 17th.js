//Write a program that sorts an array of numbers in ascending and descending order.

//Using Loop:
// let arr = [3,7,2,9,6,1,8,5,4];

// for(let i=0; i<arr.length; i++) {
//     for(let j=i+1; j<arr.length; j++) {
//         if(arr[i] > arr[j]) {           //If the left value is greater than the right value, then swap it
//             let temp = arr[i];          //Swap process
//             arr[i] = arr[j];
//             arr[j] = temp;
//         }
//     }
// }

// console.log("Ascending:", arr);

// let arr = [3,7,2,9,6,1,8,5,4];

// for(let i=0; i<arr.length; i++) {
//     for(let j=i+1; j<arr.length; j++) {
//         if(arr[i] < arr[j]) {           //If the left value is smaller than the right value, then swap it
//             let temp = arr[i];          //Swap process
//             arr[i] = arr[j];
//             arr[j] = temp;
//         }
//     }
// }

// console.log("Descending:", arr);



// ====================================================================================================================================

//Using Reduce:
// let arr = [5,2,9,1,7];

// let asc = arr.reduce((acc,cur) => {
//     let index = acc.findIndex((el)=> 
//         cur < el;                               //Check if the current value is less than the element
//     )

//     if(index == -1) {
//         acc.push(cur);                 
//     }
//     // else {
//     //     acc.splice(index, 0, cur);    //If the condition satisfies it will insert the current value instead of the element at that position
//     // }
//     return acc;
// }, []);
// console.log("Ascending:", asc);

// let arr = [5,2,9,1,7];

// let des = arr.reduce((acc,cur) => {
//     let index = acc.findIndex(
//         el => cur > el                //Check if the current value is greater than the element
//     );

//     if(index == -1) {
//         acc.push(cur);                 
//     }else {
//         acc.splice(index, 0, cur);    //If the condition satisfies it will insert the current value instead of the element at that position
//     }
//     return acc;
// }, []);
// console.log("Descending:", des);

let arr = [1,7,4,9,2,5];

let asc = arr.reduce((acc,cur) => {
    let a = acc.findIndex((el) => 
      cur < el    
    )
    if(a == -1) {
        acc.push(cur)
    }
    else {
        acc.splice(a, 0, cur)
    }

    return acc;
    
}, [])

console.log(asc)

//[4,2,5,8,9]
// acc = []
// cur =[4,2,5,8,9]

//4 < []
//a == -1   no data found
 //[4]

 //2 < [4]
 //[2,4]

 // [1]
 // 7 < 1

//  [1,7]
 // 4
// 4 < 7

//9
// 9 < 4
