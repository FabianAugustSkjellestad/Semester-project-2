import { post } from "./apiClient.js";

// Register a new user
export async function registerUser(userData) {
    try {
        const register = await post("/auth/register", userData);
        return register;
    } catch (error) {
        console.error(error.message);
        throw error;
    }
}

// Login a user
export async function loginUser(credentials) {
    try {
        const login = await post("/auth/login", credentials);
        return login;
    } catch (error) {
        console.error(error.message);
        throw error;
    }
}