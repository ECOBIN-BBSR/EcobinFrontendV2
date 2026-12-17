import { createContext, useContext, useEffect, useState } from "react";

import {
    login as loginApi,
    logout as logoutApi,
    refreshToken,
} from "../services/authService";

const AuthContext = createContext(null);

const mapUser = (result) => ({
    userId: result.userId,
    name: result.name,
    email: result.email,
    accountType: result.accountType,
});

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(
          import.meta.env.DEV
        ? {
            userId: 1,
            name: "Test Seller",
            email: "seller@test.com",
            accountType: "SuperAdmin", // Or COLLECTOR
        }
        : null
    );
    const [loading, setLoading] = useState(!import.meta.env.DEV);

    // Restore authentication when application loads
    useEffect(() => {

        let isMounted = true;

        const initializeAuth = async () => {
            if (import.meta.env.DEV) return;
            try {

                const result = await refreshToken();

                if (isMounted) {
                    setUser(mapUser(result));
                }

            } catch (error) {

                console.error(
                    "Authentication initialization failed:",
                    error.response?.data || error.message
                );

                if (isMounted) {
                    setUser(null);
                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }

            }
        };

        initializeAuth();

        return () => {
            isMounted = false;
        };

    }, []);

    const login = async (credentials) => {

        const result = await loginApi(credentials);

        setUser(mapUser(result));

        return result;
    };

    const logout = async () => {

        try {
            await logoutApi();
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: !!user,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);