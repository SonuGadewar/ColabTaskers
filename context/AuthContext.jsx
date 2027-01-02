import { CURRENT_USER } from "@/constants/mockGroups";
import { usePersistedState } from "@/hooks/usePersistedState";
import { createContext, useContext } from "react";

const AuthContext = createContext(null);

const INITIAL_AUTH_STATE = {
  user: {
    id: CURRENT_USER.id,
    name: CURRENT_USER.name,
    email: "sonugadewar@gmail.com",
    avatar: CURRENT_USER.avatar,
  },
  isAuthenticated: false,
};

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState, isHydrated] = usePersistedState(
    "@colab/auth",
    INITIAL_AUTH_STATE
  );

  const signIn = ({ email } = {}) => {
    const trimmedEmail = email?.trim();
    setAuthState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        email: trimmedEmail || prev.user.email,
      },
      isAuthenticated: true,
    }));
  };

  const signUp = ({ name, email } = {}) => {
    setAuthState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        name: name?.trim() || prev.user.name,
        email: email?.trim() || prev.user.email,
      },
      isAuthenticated: true,
    }));
  };

  const signOut = () => {
    setAuthState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
  };

  const updateUserProfile = ({ name }) => {
    const trimmed = name?.trim();
    if (!trimmed) return;
    setAuthState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        name: trimmed,
      },
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        user: authState.user,
        isAuthenticated: authState.isAuthenticated,
        isHydrated,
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
