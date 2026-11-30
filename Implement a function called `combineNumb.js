// <!-- Implement a function called `combineNumbers` that receives an array of even and odd numbers mixed, and returns a new array which only contain two elements.

// The first element should be all even numbers from the original array sorted and concatenated into a string. 

// The second element should be all odd numbers from the original array sorted and concatenated into a string 

// examples: 

// ```jsx
// combineNumbers([1, 2, 3]) // return ['2', '13']
// combineNumbers([5, 2, 4, 7, 0]) // return ['024', '57']
// combineNumbers([1, 3, 5, 4, 9, 6, 45, 11, 8, 22]) // return ['46822', '13591145']
// ``` -->
function combineNumbers (nums) {
const ev = nums.filter(n => n % 2 == 0).sort((a,b) => a - b).join(""); 
const od = nums.filter(n =>  n % 2 != 0).sort((a, b) => a -b).join("");
  const arr  = [ev, od];
   return arr
}
console.log(combineNumbers([5, 2, 4, 7, 0]))
// 