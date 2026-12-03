import calculator from "../calculator.js";

test("check if the calculator object's operations returns as expected", () => {
  expect(calculator.add(5, 7)).toBe(5 + 7);
  expect(calculator.subtract(12, 3)).toBe(12 - 3);
  expect(calculator.divide(5, 7)).toBeCloseTo(0.71, 2);
  expect(calculator.multiply(3, 8)).toBe(3 * 8);
});
