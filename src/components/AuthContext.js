import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("dwellix_user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // 1. SIGNUP: Call the backend API
  const signup = async (userData) => {
    try {
      const res = await fetch("https://dwellix-portfolio-1.onrender.com/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  // 2. LOGIN: Call the backend API
  const login = async (credentials) => {
    try {
      const res = await fetch("https://dwellix-portfolio-1.onrender.com/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      setUser(data);
      localStorage.setItem("dwellix_user", JSON.stringify(data));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("dwellix_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
