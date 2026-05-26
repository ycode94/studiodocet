
"use client";

import React, { createContext, useContext, useState } from "react";

export type UserRole = "patient" | "doctor" | "admin";

type User = {
  id: string;
  phone: string;
  name: string;
  role: UserRole;
};

type AuthContextType = {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole) => {
    const mockUser: User = {
      id: "1",
      phone: "+251911223344",
      name: role === "patient" ? "Abebe Bekele" : "Dr. Solomon Tadesse",
      role: role
    };
    setUser(mockUser);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
