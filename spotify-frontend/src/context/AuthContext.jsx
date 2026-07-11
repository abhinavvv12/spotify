import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { loginUser, registerUser, logoutUser } from "../services/auth.service";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("spotify_user");
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const persistUser = (u) => {
    setUser(u);
    localStorage.setItem("spotify_user", JSON.stringify(u));
  };

  const login = async (credentials) => {
    const { data } = await loginUser(credentials);
    persistUser(data.user);
    toast.success(data.message || "Welcome back!");
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await registerUser(payload);
    persistUser(data.user);
    toast.success(data.message || "Account created!");
    return data.user;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      localStorage.removeItem("spotify_user");
      toast.success("Logged out");
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isArtist: user?.role === "artist" }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);