"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { AuthUser } from "@/types/auth.types";

/**
 * 📦 Tipado del contexto
 */
interface AuthContextType {

  user: AuthUser | null;

  token: string | null;

  /**
   * ⏳ Indica si auth
   * todavía se está cargando
   */
  authLoading: boolean;

  login: (
    user: AuthUser,
    token: string
  ) => void;

  logout: () => void;
}

/**
 * 🌐 Crear contexto
 */
const AuthContext =
  createContext<AuthContextType | null>(
    null
  );

/**
 * 🧠 Provider global
 */
export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  /**
   * 👤 Usuario autenticado
   */
  const [user, setUser] =
    useState<AuthUser | null>(null);

  /**
   * 🎟 JWT
   */
  const [token, setToken] =
    useState<string | null>(null);


  /**
   * ⏳ Estado de carga auth
   */
  const [
    authLoading,
    setAuthLoading,
  ] = useState(true);



useEffect(() => {

  /**
   * 📦 localStorage
   */
  const storedToken =
    localStorage.getItem("token");

  const storedUser =
    localStorage.getItem("user");

  /**
   * ✅ Restaurar sesión
   */
  if (
    storedToken &&
    storedUser
  ) {

    setToken(storedToken);

    setUser(
      JSON.parse(storedUser)
    );
  }

  /**
   * ✅ Finalizó verificación auth
   */
  setAuthLoading(false);

}, []);






  /**
   * 🔐 Login
   */
  const login = (
    user: AuthUser,
    token: string
  ) => {

    /**
     * 💾 Guardar memoria React
     */
    setUser(user);

    setToken(token);

    /**
     * 💾 Persistir sesión
     */
    localStorage.setItem(
      "token",
      token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );
  };

  /**
   * 🚪 Logout
   */
  const logout = () => {

    setUser(null);

    setToken(null);

    /**
     * 🗑 Limpiar storage
     */
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );
  };

  return (

    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * 🪝 Hook personalizado
 */
export function useAuth() {

  const context =
    useContext(AuthContext);

  if (!context) {

    throw new Error(
      "useAuth debe usarse dentro de AuthProvider"
    );
  }

  return context;
}