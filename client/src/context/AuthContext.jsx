
import { createContext, useContext, useState } from "react";
import { request } from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem("token")
  );

  // Sign in
  async function signIn(email, password) {
    const result = await request("/users/signin", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (!result?.token) {
      throw new Error("No authentication token received.");
    }

    localStorage.setItem("token", result.token);
    setToken(result.token);

    return result;
  }

  // Sign up
  async function signUp(userData) {
    return await request("/users", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  // Sign out
  function signOut() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: Boolean(token),
        signIn,
        signUp,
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
