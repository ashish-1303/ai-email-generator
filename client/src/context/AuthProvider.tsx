import { ReactNode, useState } from "react";
import { AuthContext } from "./AuthContext";
import { User } from "../types/authTypes";

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider = ({
  children,
}: AuthProviderProps) => {
  const [token, setToken] =
    useState<string | null>(
      localStorage.getItem("token")
    );
  const [user, setUser] = useState<User | null>(() => {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    });
  const login = (token: string, user: User) => {
    setToken(token);
    setUser(user);
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  };
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated:
          Boolean(token),
      }}
    >
     {children}
    </AuthContext.Provider>
  );
};
export default AuthProvider;