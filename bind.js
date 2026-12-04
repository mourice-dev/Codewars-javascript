// /** @format */

// const user = {
//   username: "alex_dev",
//   isLoggedIn: true,
//   // logout () {
//   //   this.isLoggedIn = false;
//   //   console.log(`${this.username} has been logged out.`);
//   // }
//   logout: function () {
//     this.isLoggedIn = false;
//     console.log(`${this.username} has been logged out.`);
//   },
// };

// // 1. Calling it directly on the object works:
// // user.logout(); -> "alex_dev has been logged out."

// // 2. Passing the method as a callback breaks it:
// // setTimeout(() => user.logout(), 1000);

// setTimeout(user.logout.bind(user), 1000);



const datas = {
  name: "maurice",
  age: 23
}

const swapp = Object.fromEntries(
  Object.entries(datas).map(([key, value]) => [value, key])
)
console.log(swapp)