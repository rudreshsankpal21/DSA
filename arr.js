const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

//  For loop
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]); // time complexity: O(n)  & space complexity: O(1)
// }

// ForEach loop
// arr.forEach(function (element, index, array) {
//   console.log("Element:", element, "Index:", index, "Array:", array); // time complexity: O(n)  & space complexity: O(1)
// });

//  for of loop
// for (const element of arr) {
//   console.log(element); // time complexity: O(n)  & space complexity: O(1)
// }

//  search value from array
// function search(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === target) {
//       console.log("Target  :", i);  // time complexity: O(n)  & space complexity: O(1)
//       break;
//     }
//   }
//   console.log("Element not found");
  
// }
// search(arr,12)


//  find method
// let result = arr.find(function (elements) {
//   return elements > 8  // time complexity: O(n)  & space complexity: O(1)
// })

// console.log(result);


//  splice method slices the arr index
// arr.splice(2,5)

//  pop removes the last element
// arr.pop();

// shift removes the first element
// arr.shift();

//  delete method - delete arr index
// delete arr[4];
// console.log(arr);
