import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem("accessToken");

    // No token = not logged in
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await api.get("/auth/me");

      const currentUser = response.data?.data || response.data?.user;

      if (currentUser) {
        setUser(currentUser);
      } else {
        console.error("Invalid /auth/me response:", response.data);
        setUser(null);
      }
    } catch (error) {
      console.error(
        "Auth check failed:",
        error.response?.status,
        error.response?.data || error.message,
      );

      // Only remove token when server explicitly says unauthorized
      if (error.response?.status === 401) {
        localStorage.removeItem("accessToken");
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const login = async (email, password, turnstileToken = null) => {
    const response = await api.post("/auth/login", {
      email,
      password,
      turnstileToken,
    });

    const accessToken = response.data.data.accessToken;

    localStorage.setItem("accessToken", accessToken);

    setUser({
      userId: response.data.data.userId,
      email: response.data.data.email,
    });

    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
        fetchCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
