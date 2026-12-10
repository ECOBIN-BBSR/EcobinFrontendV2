
import { createContext, useContext, useEffect, useState } from "react";

import {
  login as loginApi,
  logout as logoutApi,
  refreshToken,
} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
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
