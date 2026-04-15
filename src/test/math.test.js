const { sum, subtract, multiply, divide } = require("../utils/math");

describe("Math Utils", () => {
    test("adds 1 + 2 to equal 3", () => {
        expect(sum(1, 2)).toBe(3);
    });

    test("subtracts 2 - 1 to equal 1", () => {
        expect(subtract(2, 1)).toBe(1);
    });

    test("multiplies 2 * 2 to equal 4", () => {
        expect(multiply(2, 2)).toBe(4);
    });

    test("divides 2 / 2 to equal 1", () => {
        expect(divide(2, 2)).toBe(1);
    });

    test("throws on divide by zero", () => {
        expect(() => divide(2, 0)).toThrow("Division by zero is not allowed");
    });
});