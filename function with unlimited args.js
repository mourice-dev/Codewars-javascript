/** @format */

function combineNames(...names) {
  if (names.length <= 1) {
    return names[0] || "";
  }

  const firstNames = names.slice(0, -1).join(" ");
  const lastName = names[names.length - 1].toUpperCase(); ///  const lastName = names.at(-1).toUpperCase();

  return `${firstNames} ${lastName}`;
}
console.log(combineNames("David")); // return 'David'
console.log(combineNames("John", "Doe")); // return 'John DOE'
console.log(combineNames("Jean", "Marie", "Vianney")); // return 'Jean Marie VIANNEY'
console.log(combineNames("Neymar", "Silva", "Santos", "Junior")); // return 'Neymar Silva Santos JUNIOR'
