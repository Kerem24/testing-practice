import caesarCipher from "../caesarCipher.js";

describe("caesarCipher", () => {
  test("shifts letters forward", () => {
    expect(caesarCipher("Hello World!", 3)).toBe("Khoor Zruog!");
  });

  test("shifts letters backward (decrypt)", () => {
    expect(caesarCipher("Khoor Zruog!", -3)).toBe("Hello World!");
  });

  test("wraps around the alphabet", () => {
    expect(caesarCipher("xyzXYZ", 3)).toBe("abcABC");
  });

  test("handles shifts greater than 26", () => {
    expect(caesarCipher("abc", 29)).toBe("def");
  });

  test("leaves numbers and symbols unchanged", () => {
    expect(caesarCipher("123 !@#", 5)).toBe("123 !@#");
  });
});
