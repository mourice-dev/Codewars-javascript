// Define a function that removes duplicates from an array of non negative numbers and returns it as a result.

// The order of the sequence has to stay the same.

// Examples:

// Input -> Output
// [1, 1, 2] -> [1, 2]
// [1, 2, 1, 1, 3, 2] -> [1, 2, 3]
// FundamentalsArraysLists

function distinct(a) {
  // const b = new Set(a);
  // return [...b]

  const x = [...new Set(a)]
  return x
}
console.log(distinct([1, 2, 1, 1, 3, 2]))