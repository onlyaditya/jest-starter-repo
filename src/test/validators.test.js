const { isValidEmail, isStrongPassword, isNonEmptyString } = require('../utils/validators');

describe('Email Validation', () => {
    test('Valid Email should return true', () => {
        expect(isValidEmail("test@example.com")).toBe(true);
    });

    test('Invalid Email should return false', () => {
        expect(isValidEmail("invalid-email")).toBe(false);
    });
});

describe('Password Validation', () => {
    test('Strong Password should return true', () => {
        expect(isStrongPassword("Password1")).toBe(true);
    });

    test('Weak Password should return false', () => {
        expect(isStrongPassword("pass")).toBe(false);
    });
});

describe('String Validation', () => {
    test('Non-Empty String should return true', () => {
        expect(isNonEmptyString("Hello")).toBe(true);
    });

    test('Empty string should return false', () => {
        expect(isNonEmptyString("   ")).toBe(false);
    });
});