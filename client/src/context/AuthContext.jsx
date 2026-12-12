
import { createContext, useContext, useState, useEffect } from "react";
import { request } from "../api.js";

const AuthContext = createContext(null);

// Get the expiration time from a JWT
function getExpiration(token) {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
    );

    return decoded.exp * 1000;
  } catch {
    return 0;
  }
}

// Check whether a token has expired
function isTokenValid(token) {
  return Boolean(token) && getExpiration(token) > Date.now();
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    const storedToken = localStorage.getItem("token");

    if (isTokenValid(storedToken)) {
      return storedToken;
    }

    localStorage.removeItem("token");
    return null;
  });

  // Automatically sign out when the token expires
  useEffect(() => {
    if (!token) return;

    const remainingTime = getExpiration(token) - Date.now();

    if (remainingTime <= 0) {
      signOut();
      return;
    }

    const timer = setTimeout(signOut, remainingTime);

    return () => clearTimeout(timer);
  }, [token]);

  // Sign in
  async function signIn(email, password) {
    const result = await request("/users/signin", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (!result?.token || !isTokenValid(result.token)) {
      throw new Error("No valid authentication token received.");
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
        isAuthenticated: isTokenValid(token),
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
