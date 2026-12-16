/** @format */

function batteryBars(percent) {
  const barCount = Math.trunc(percent / 20);
  const points = Math.abs(barCount - 5);
  return `[${"#".repeat(barCount)}${".".repeat(points)}]`;
}
console.log(batteryBars(81));
