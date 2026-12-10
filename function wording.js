/** @format */

function wording(word) {
  const words = word.split(" ");
  return words
    .map((wrd) => wrd.slice(0, 1).toUpperCase() + wrd.slice(1))
    .join(" ");
}
console.log(wording("Originally created by Meta"));
