import React, { createContext, useContext, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("blogverseUser");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData, token) => {
    localStorage.setItem("blogverseUser", JSON.stringify(userData));
    localStorage.setItem("blogverseToken", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("blogverseUser");
    localStorage.removeItem("blogverseToken");
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout, api }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
