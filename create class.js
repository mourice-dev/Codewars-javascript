/** @format */

class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
  describe() {
    console.log(`Brand: ${this.brand}, year: ${this.year}`);
  }
}
const car1 = new Car("TOYOTA", 2020);

car1.describe();
