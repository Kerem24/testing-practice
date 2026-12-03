import reverseString from "../reverseString.js";

test("check if string is reversed in true order", () => {
  expect(reverseString("selam")).toBe("males");
  expect(reverseString("MelEm")).toBe("mEleM");
  expect(reverseString(" Salim")).toBe("milaS");
  expect(reverseString("kerEm  ")).toBe("mErek");
});
