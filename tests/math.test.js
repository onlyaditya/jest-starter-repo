const {sum, subtract, multiply, divide} = require('../src/utils/math');

test("adds 1 + 2 to equal 3", () => {
  expect(sum(1, 2)).toBe(3);
});

test("subtract 4 - 5 to equal -1",()=>{
    expect(subtract(4,5)).toBe(-1)
})

test('multiply 5 * 2 to equal 10',()=>{
    expect(multiply(5,2)).toBe(10)
})

test('divide 10/2 to equal to 5',()=>{
    expect(divide(10,2)).toBe(5)
})

