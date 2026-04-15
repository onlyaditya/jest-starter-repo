const { registerUser, loginUser } = require('../src/services/authService');

test('registerUser returns error when user data is missing', () => {
	expect(registerUser(null)).toEqual({
		success: false,
		message: 'User data is required',
	});
});

test('registerUser returns error when name is missing', () => {
	expect(
		registerUser({
			name: '',
			email: 'student@demo.com',
			password: 'Password123',
		})
	).toEqual({
		success: false,
		message: 'Name is required',
	});
});

test('registerUser returns error for invalid email', () => {
	expect(
		registerUser({
			name: 'Student',
			email: 'bad-email',
			password: 'Password123',
		})
	).toEqual({
		success: false,
		message: 'Invalid email',
	});
});

test('registerUser returns error for weak password', () => {
	expect(
		registerUser({
			name: 'Student',
			email: 'student@demo.com',
			password: 'weak',
		})
	).toEqual({
		success: false,
		message: 'Password is not strong enough',
	});
});

test('registerUser succeeds with valid user data', () => {
	expect(
		registerUser({
			name: 'Student',
			email: 'student@demo.com',
			password: 'Password123',
		})
	).toEqual({
		success: true,
		message: 'User registered successfully',
	});
});

test('loginUser returns error for invalid email format', () => {
	expect(loginUser('bad-email', 'Password123')).toEqual({
		success: false,
		message: 'Invalid email format',
	});
});

test('loginUser returns error when password is missing', () => {
	expect(loginUser('student@demo.com', '')).toEqual({
		success: false,
		message: 'Password is required',
	});
});

test('loginUser returns error for invalid credentials', () => {
	expect(loginUser('student@demo.com', 'WrongPass123')).toEqual({
		success: false,
		message: 'Invalid credentials',
	});
});

test('loginUser succeeds with valid credentials', () => {
	expect(loginUser('student@demo.com', 'Password123')).toEqual({
		success: true,
		message: 'Login successful',
	});
});
