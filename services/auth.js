import { account, ID } from "@/lib/appwrite";

export async function register(name, email, password) {
    try {
        console.log("Registering user with email:", email);
        const user = await account.create(
            ID.unique(),
            email, 
            password, 
            name
        );
        console.log("User registered successfully:", user);
        await loginUser(email, password);
        return {success : true, userId: user.$id};
    } catch (error) {
        console.error("Error registering user:", error || error.message);
        return {
            success: false, 
            error: error || error.message
        };
    }
}

export async function loginUser(email, password) {
    try {
        console.log("Logging in user with email:", email);

        const session = await account.createEmailPasswordSession(email, password);
        console.log("User logged in successfully:", session);

        const user = await account.get();
        console.log("Logged in as:", user.name, "with email:", user.email);

        return {
            success: true, 
            user: {
                id: user.$id,
                name: user.name,
                email: user.email
            }
        };
    } catch (error) {
        console.error("Error logging in user:", error || error.message);
        return {
            success: false, 
            error: error.message || "Login Failed check email/password"
        };
    }
}

export async function logoutUser() {
    try {
        await account.deleteSession("current");
        console.log("User logged out successfully");
        return { success: true };
    } catch (error) {
        console.error("Error logging out user:", error || error.message);
        return {
            success: false, 
            error: error.message || "Logout Failed"
        };
    }       
}

export async function getCurrentUser() {
    try {
        const user = await account.get();
        console.log("Current user:", user);
        return {
            success: true, 
            user: {
                id: user.$id,
                name: user.name,
                email: user.email
            }
        };
    } catch (error) {
        console.error("Error fetching current user:", error || error.message);
        return {
            success: false, 
            error: error.message || "No user logged in"
        };
    }
}

export async function checkAuthStatus() {
    try {
        const user = await account.get();
        return { isAuthenticated: true, user };
    } catch (error) {
        return { isAuthenticated: false, user: null };
    }
}