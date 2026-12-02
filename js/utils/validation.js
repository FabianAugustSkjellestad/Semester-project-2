export function isValidName(name) {
    const trimmed = name.trim();
    const regex = /^[A-Za-z0-9_]{3,20}$/; // Alphanumeric and underscores, 3-20 characters

    if (!regex.test(trimmed)) {
        return {
            valid: false,
            message: "Name must be 3-20 characters long and can only contain letters, numbers, and underscores.",
        };
    }

    return { valid: true, message: "" };
}

export function isValidEmail(email) {
    const trimmed = email.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email format

    if (!regex.test(trimmed)) {
        return {
            valid: false,
            message: "Please enter a valid email address.",
        };
    }

    if (!trimmed.toLowerCase().endsWith("@stud.noroff.no")) {
        return {
            valid: false,
            message: "Email must end with @stud.noroff.no to be allowed to register.",
        };
    }

    return { valid: true, message: "" };
}

export function isValidPassword(password) {
    const trimmed = password.trim();

    if (trimmed.length < 8) {
        return {
            valid: false,
            message: "Password must be at least 8 characters long.",
        };
    }

    return { valid: true, message: "" };
}