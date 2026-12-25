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

// function createOddNumbersArray(n) {
//   let res = [];
//   for(let i = 0 ; i< n ; i++){
//     res.push(2 * i + 1);
// }
// return res;
// }
// console.log(createOddNumbersArray(5));

// function reverseArray(arr) {
//     // return arr.slice().reverse(); // shortcut for reversing an arr element
//     let res = [];
//     for (let i = arr.length -1 ; i >= 0; i--) {
//     res.push(arr[i])        ;
//     }
//     return res;
// }

// console.log(reverseArray([1, 2, 3, 4, 5]));

// function modifyArray(arr, index, value) {
//    arr.splice(index, 0, value);
//    return arr
// }

// console.log(modifyArray([1, 2, 3], 5, 55));

// function findMinMax(arr) {
//        return {
//         min : Math.min(...arr),
//         max: Math.max(...arr)
//        }
// }

// console.log(findMinMax([1,2,3,4,5,6]));

// function sumArray(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// console.log(sumArray([1, 2, 3, 4]));

// function twoSum(nums, target) {
//   const map = {};
//   for (let i = 0; i < nums.length; i++) {
//     const need = target - nums[i];
//     if (need in map) return [map[need], i];
//     map[nums[i]] = i;
//   }
// }

// console.log(twoSum([1, 2, 3, 4, 5, 6], 3));

// function rotate(nums, k) {
//     const n = nums.length;
//     const copy = nums.slice();

//     for (let i = 0; i < n; i++) {
//         nums[(i + k) % n] = copy[i];
//     }
// }

// console.log(rotate([1,2,3,4,5,6,7], 3));
