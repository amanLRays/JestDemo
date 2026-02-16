export function validateLogin(email, password) {
    if (!email) return "Email is required";
    if (!password) return "Password is required";
    if (password.length < 6) return "Password too short";
    return "Valid";
}
