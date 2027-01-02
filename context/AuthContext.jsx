import { CURRENT_USER } from "@/constants/mockGroups";
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: CURRENT_USER.id,
    name: CURRENT_USER.name,
    email: "sonugadewar@gmail.com",
    avatar: CURRENT_USER.avatar,
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const signIn = ({ email } = {}) => {
    const trimmedEmail = email?.trim();
    if (trimmedEmail) {
      setUser((prev) => ({ ...prev, email: trimmedEmail }));
    }
    setIsAuthenticated(true);
  };

  const signUp = ({ name, email } = {}) => {
    setUser((prev) => ({
      ...prev,
      name: name?.trim() || prev.name,
      email: email?.trim() || prev.email,
    }));
    setIsAuthenticated(true);
  };

  const signOut = () => {
    setIsAuthenticated(false);
  };

  const updateUserProfile = ({ name }) => {
    const trimmed = name?.trim();
    if (!trimmed) return;
    setUser((prev) => ({ ...prev, name: trimmed }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        signIn,
        signUp,
        signOut,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
