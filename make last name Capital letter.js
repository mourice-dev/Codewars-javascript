/** @format */

function combineNames(name) {
  let names = name.split(" ");
  if (names.length > 1) {
    return (
      names.slice(0, -1).join(" ") +
      " " +
      names.slice(-1).join("").toUpperCase()
    );
  } else {
    return names.join("");
  }
}
console.log(combineNames("David nshuti"));
