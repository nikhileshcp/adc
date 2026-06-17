import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import * as SecureStore from "expo-secure-store";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    restoreUser();
  }, []);

  async function restoreUser() {
    try {
      const storedUser = await SecureStore.getItemAsync("user");

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.log("restore user error", err);
    } finally {
      setLoading(false);
    }
  }

  async function signIn(userData) {
    setUser(userData);

    await SecureStore.setItemAsync(
      "user",
      JSON.stringify(userData)
    );
  }

  async function signOut() {
    setUser(null);

    await SecureStore.deleteItemAsync("user");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}