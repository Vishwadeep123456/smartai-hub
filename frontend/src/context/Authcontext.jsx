
import {
  createContext,
  useContext,
  useState
} from "react";

// Create Auth Context
const AuthContext = createContext(null);

// Auth Provider
export function AuthProvider({ children }) {

  // Get saved user data
  const [auth, setAuth] = useState(() => {
    try {
      const token = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      return {
        token: token || null,
        user: savedUser ? JSON.parse(savedUser) : null
      };
    } catch (error) {
      console.error("Auth data error:", error);

      return {
        token: null,
        user: null
      };
    }
  });

  // Login Function
  const login = (userData, tokenValue) => {
    const authToken = tokenValue || userData?.token;

    if (!authToken) {
      throw new Error("Authentication token is required");
    }

    const user = {
      ...userData
    };

    delete user.token;

    localStorage.setItem("token", authToken);
    localStorage.setItem("user", JSON.stringify(user));

    setAuth({
      token: authToken,
      user
    });
  };

  // Register Function
  const register = (userData, tokenValue) => {
    login(userData, tokenValue);
  };

  // Logout Function
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("subscription");

    setAuth({
      token: null,
      user: null
    });
  };

  // Update User Profile
  const updateUser = (updatedData) => {
    setAuth((previousAuth) => {
      const updatedUser = {
        ...previousAuth.user,
        ...updatedData
      };

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      return {
        ...previousAuth,
        user: updatedUser
      };
    });
  };

  // Check Login Status
  const isAuthenticated = Boolean(auth.token);

  const value = {
    user: auth.user,
    token: auth.token,
    isAuthenticated,
    login,
    register,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom Auth Hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

export default AuthContext;
