/** @format */

const original = { a: 1, b: 2 };
const swapp = Object.fromEntries(
  Object.entries(original).map(([key, value]) => [value, key]),
);
console.log(swapp);

// const original = { a: 1, b: 2, c: 3 };

// const swapped = Object.fromEntries(
//   Object.entries(original).map(([key, value]) => [value, key])
// );

// console.log(swapped); // { '1': 'a', '2': 'b', '3': 'c' }

for (const [key, value] of Object.entries(original)) {
  swapp[value] = key 
}
console.log (swapp)