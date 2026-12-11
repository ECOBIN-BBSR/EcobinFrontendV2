
import { createContext, useContext, useEffect, useState } from "react";

import {
  login as loginApi,
  logout as logoutApi,
  refreshToken,
} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    import.meta.env.DEV
        ? {
            userId: 1,
            name: "Test Seller",
            email: "seller@test.com",
            accountType: "SELLER", // Or COLLECTOR
        }
        : null
);

const [loading, setLoading] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      if (import.meta.env.DEV) return;

      try {
        const result = await refreshToken();

        setUser({
          userId: result.userId,
          name: result.name,
          email: result.email,
          accountType: result.accountType,
        });
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    const result = await loginApi(credentials);

    setUser({
      userId: result.userId,
      name: result.name,
      email: result.email,
      accountType: result.accountType,
    });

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
