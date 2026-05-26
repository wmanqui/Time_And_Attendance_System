"use client";

/* ========================================================= */
/* 📄 AUTH CONTEXT                                            */
/* ========================================================= */

/**
 * Contexto global de autenticación
 *
 * Responsabilidades:
 *
 * ✔ Mantener usuario autenticado
 * ✔ Mantener JWT
 * ✔ Restaurar sesión
 * ✔ Persistir login
 * ✔ Ejecutar logout
 * ✔ Compartir auth global
 *
 * Flujo:
 *
 * Login
 *
 * ↓
 *
 * auth.service
 *
 * ↓
 *
 * AuthContext.login()
 *
 * ↓
 *
 * localStorage
 *
 * ↓
 *
 * Restauración automática
 *
 * Estados:
 *
 * user
 * token
 * authLoading
 *
 * Persistencia:
 *
 * localStorage.token
 * localStorage.user
 */


/* ========================================================= */
/* 📦 IMPORTS                                                 */
/* ========================================================= */

import {

  createContext,

  useContext,

  useEffect,

  useState,

}

from "react";

import {

  AuthUser,

}

from "@/types/auth.types";


/* ========================================================= */
/* 🧩 TIPADO CONTEXTO                                         */
/* ========================================================= */

/**
 * Estructura compartida
 * por AuthContext
 */
interface AuthContextType {

  /**
   * 👤 Usuario autenticado
   */
  user:
    AuthUser | null;


  /**
   * 🎟 JWT
   */
  token:
    string | null;


  /**
   * ⏳ Estado carga auth
   *
   * true:
   * verificando sesión
   *
   * false:
   * lista
   */
  authLoading:
    boolean;


  /**
   * 🔐 Login
   */
  login: (

    user:
      AuthUser,

    token:
      string

  ) => void;


  /**
   * 🚪 Logout
   */
  logout: () => void;

}


/* ========================================================= */
/* 🌐 CREAR CONTEXTO                                          */
/* ========================================================= */

const AuthContext =
createContext<
AuthContextType | null
>(

  null

);


/* ========================================================= */
/* 🔐 AUTH PROVIDER                                           */
/* ========================================================= */

/**
 * Provider principal
 *
 * Envuelve:
 *
 * Login
 * Dashboard
 * Admin
 * RRHH
 */
export function AuthProvider({

  children,

}: {

  children:
    React.ReactNode;

}) {

  /**
   * =====================================
   * 👤 USUARIO
   * =====================================
   */
  const [

    user,

    setUser,

  ] = useState<
    AuthUser | null
  >(null);



  /**
   * =====================================
   * 🎟 TOKEN JWT
   * =====================================
   */
  const [

    token,

    setToken,

  ] = useState<
    string | null
  >(null);



  /**
   * =====================================
   * ⏳ CARGA AUTENTICACIÓN
   * =====================================
   */
  const [

    authLoading,

    setAuthLoading,

  ] = useState(
    true
  );



  /**
   * =====================================
   * ♻ RESTAURAR SESIÓN
   * =====================================
   *
   * Se ejecuta:
   *
   * al iniciar frontend
   */
  useEffect(() => {

    /**
     * 📦 Leer localStorage
     */
    const storedToken =

      localStorage.getItem(
        "token"
      );



    const storedUser =

      localStorage.getItem(
        "user"
      );



    /**
     * ✅ Restaurar sesión
     */
    if (

      storedToken &&

      storedUser

    ) {

      setToken(
        storedToken
      );



      setUser(

        JSON.parse(
          storedUser
        )

      );

    }



    /**
     * ✅ Finalizó carga
     */
    setAuthLoading(
      false
    );

  }, []);



  /**
   * =====================================
   * 🔐 LOGIN
   * =====================================
   *
   * Guarda:
   *
   * React
   * localStorage
   */
  const login = (

    user:
      AuthUser,

    token:
      string

  ) => {

    /**
     * 💾 Memoria React
     */
    setUser(
      user
    );

    setToken(
      token
    );



    /**
     * 💾 Persistencia
     */
    localStorage.setItem(

      "token",

      token

    );



    localStorage.setItem(

      "user",

      JSON.stringify(
        user
      )

    );

  };



  /**
   * =====================================
   * 🚪 LOGOUT
   * =====================================
   *
   * Limpia:
   *
   * React
   * localStorage
   */
  const logout = () => {

    /**
     * 🧹 React
     */
    setUser(
      null
    );

    setToken(
      null
    );



    /**
     * 🗑 localStorage
     */
    localStorage.removeItem(
      "token"
    );



    localStorage.removeItem(
      "user"
    );

  };



  /**
   * =====================================
   * 🌐 PROVIDER
   * =====================================
   */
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


/* ========================================================= */
/* 🪝 HOOK PERSONALIZADO                                      */
/* ========================================================= */

/**
 * Hook reutilizable
 *
 * Uso:
 *
 * const {
 *   user,
 *   token,
 *   login,
 *   logout
 * } = useAuth()
 */
export function useAuth() {

  const context =
    useContext(
      AuthContext
    );



  /**
   * ❌ Protección
   */
  if (!context) {

    throw new Error(

      "useAuth debe usarse dentro de AuthProvider"

    );

  }



  return context;

}