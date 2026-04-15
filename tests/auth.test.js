const {registerUser, loginUser} = require('../src/services/authService')

test('registers Rahul',()=>{
    expect(
      registerUser({
        name: "Rahul",
        email: "rahul@gmail.com",
        password: "Str0ng@Pass123"
      }),
    ).toStrictEqual({
      success: true,
      message: "User registered successfully",
    });
})

test('Login Rahul',()=>{
    expect(loginUser("student@demo.com", "Password123")).toStrictEqual({
      success: true,
      message: "Login successful",
    });
})