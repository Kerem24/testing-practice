import capitalize from "../capitalize.js";

test("check if capitalizer function returns as expected", () => {
  expect(capitalize("hello")).toBe("Hello");
  expect(capitalize("kerem")).toBe("Kerem");
});
