import { validateLogin } from './auth';

describe('Login Validation', () => {
    it('should return error if email is empty', () => {
        expect(validateLogin('', '123456')).toBe("Email is required");
    });

    it('should return error if password is empty', () => {
        expect(validateLogin('test@mail.com', '')).toBe("Password is required");
    });

    it('should return error if password is short', () => {
        expect(validateLogin('test@mail.com', '123')).toBe("Password too short");
    });

    it('should return Valid for correct inputs', () => {
        expect(validateLogin('test@mail.com', '123456')).toBe("Valid");
    });
});
