import { useState, useEffect, createContext, useContext } from "react";
import { registerRequest, loginRequest, verifyTokenRequest } from "../api/auth";
import { AuthContext } from "../hooks/AuthHooks.js";
import Cookie from "js-cookie";

// AuthProvider component manages user authentication state and provides methods for sign up, sign in, and logout
// It uses cookies to store the authentication token and checks the token validity on initial load
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const signUp = async (data) => {
    try {
      const res = await registerRequest(data);
      console.log("Registration successful:", res.data.message);
      setUser(res.data.user);
      setIsAuthenticated(true);
      setError([]);
    } catch (error) {
      console.error(
        "Error during sign up:",
        error.response?.data || error.message
      );
      const errorData = error.response?.data || error.message;
      setError(
        errorData?.error
          ? [errorData.error] // muestra el error real: "User already exists"
          : [errorData?.message || "Error en el registro"]
      );
      setIsAuthenticated(false);
    }
  };

  // Sign in function
  // This function handles user login, sets the user state, and manages authentication status
  const signIn = async (data) => {
    try {
      const res = await loginRequest(data);
      console.log("login successful:", res.data.message);
      setUser(res.data.user);
      setIsAuthenticated(true);
      setError([]);
    } catch (error) {
      console.error(
        "Error during sign in:",
        error.response?.data || error.message
      );
      const errorData = error.response?.data || error.message;
      setError(
        errorData?.error
          ? [errorData.error]
          : [errorData?.message || "Error en el inicio de sesión"]
      );
      setIsAuthenticated(false);
    }
  };

  // Logout function
  // This function clears the user state, removes the authentication token from cookies, and updates the authentication status
  const logout = () => {
    Cookie.remove("token");
    setUser(null);
    setIsAuthenticated(false);
    setError([]);
  };

  useEffect(() => {
    if (error.length > 0) {
      const timer = setTimeout(() => {
        setError([]);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Check authentication status on initial load
  // This function checks if a valid authentication token exists in cookies and verifies it with the server
  useEffect(() => {
    async function checkAuthentication() {
      const cookie = Cookie.get();
      if (!cookie.token) {
        console.log("No token found in cookies");
        setIsAuthenticated(false);
        setLoading(false);
        return setUser(null);
      } else {
        try {
          const res = await verifyTokenRequest(cookie.token);
          console.log("Token verification response:", res);
          if (!res.data) {
            setIsAuthenticated(false);
            setLoading(false);
          }
          setIsAuthenticated(true);
          setUser(res.data);
          setLoading(false);
        } catch (error) {
          setIsAuthenticated(false);
          setUser(null);
          setLoading(false);
          console.error("Error verifying token:", error);
        }
      }
    }
    checkAuthentication();
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ signUp, signIn, logout, user, isAuthenticated, error, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
