const { sum, subtract, multiply, divide } = require("../utils/math");

describe("Math Utils", () => {
    test('adds 1+2 is equals to 3', () => {
        expect(sum(1, 2)).toBe(3);
    }),
        test('subtract 2-1 is equals to 1', () => {
            expect(subtract(2, 1)).toBe(1);
        }),
        test('multiply 2*2 is equals to 4', () => {
            expect(multiply(2, 2)).toBe(4);
        })
    test('divide 2/2 is equals to 1', () => {
        expect(divide(2, 2)).toBe(1);
    })
    test("Divide by Zero", () => {
        expect(() => divide(2, 0)).toThrow();
    })
})