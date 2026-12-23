import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import api from "../utils/axios";

// Define the shape of the user object (customize as needed)
interface User {
  _id?: string;
  name?: string;
  email?: string;
  role?: string;
  // Add more fields as per your backend response
}

// Define the context value type
interface AuthContextType {
  user: User | null;
  token: string | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
  logout: () => void;
}

// Create the context with a default value of undefined
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define props for AuthProvider
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

  const [loading, setLoading] = useState<boolean>(!!token);

  // After a page refresh, load the logged-in user again using the saved token
  useEffect(() => {
    if (!token || user) {
      setLoading(false);
      return;
    }
    api
      .get<User>("/users/me")
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, [token, user]);

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, setUser, setToken, logout }}>
      {loading ? <p style={{ padding: 24 }}>Loading...</p> : children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
