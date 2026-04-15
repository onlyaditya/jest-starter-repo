const { registerUser } = require("../src/services/authService");

test("registerUser successfully registers a user", () => {
  const userData = {
    name: "John Doe",
    email: "test@example.com",
    password: "Password123",
  };

  const result = registerUser(userData);

  expect(result).toEqual({
    success: true,
    message: "User registered successfully",
  });
});

test("registerUser fails with missing user object", () => {
  const result = registerUser(null);

  expect(result).toEqual({
    success: false,
    message: "User data is required",
  });
});

test("registerUser fails with missing name", () => {
  const userData = { email: "test@example.com", password: "Password123" };

  const result = registerUser(userData);

  expect(result).toEqual({
    success: false,
    message: "Name is required",
  });
});

test("registerUser fails with invalid email", () => {
  const userData = {
    name: "John",
    email: "invalid-email",
    password: "Password123",
  };

  const result = registerUser(userData);

  expect(result).toEqual({
    success: false,
    message: "Invalid email",
  });
});

test("registerUser fails with weak password", () => {
  const userData = {
    name: "John",
    email: "test@example.com",
    password: "123",
  };

  const result = registerUser(userData);

  expect(result).toEqual({
    success: false,
    message: "Password is not strong enough",
  });
});
