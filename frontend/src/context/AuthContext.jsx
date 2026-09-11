import { createContext, useContext, useEffect, useState } from "react";

import { getCurrentUser, loginUser } from "../services/auth.service";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await getCurrentUser();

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
    const response = await loginUser({
      email,
      password,
      turnstileToken,
    });

    const accessToken = response.data?.data?.accessToken;

    if (!accessToken) {
      throw new Error("Access token was not returned");
    }

    localStorage.setItem("accessToken", accessToken);

    const loggedInUser = {
      userId: response.data.data.userId,
      email: response.data.data.email,
    };

    setUser(loggedInUser);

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
