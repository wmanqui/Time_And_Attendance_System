"use client";

import { useState } from "react";

import { login } from "@/services/auth.service";

import { useAuth } from "@/contexts/AuthContext";

import Dashboard from "@/components/dashboard/Dashboard";

export default function HomePage() {

  /**
   * 🔐 Context Auth
   */
  const {
    user,
    login: saveLogin,
  } = useAuth();

  /**
   * 📥 Estados login
   */
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  /**
   * 📢 Mensaje UI
   */
  const [message, setMessage] = useState("");

  /**
   * 🔐 Login
   */
  const handleLogin = async () => {

    try {

      /**
       * 🌐 Backend request
       */
      const data = await login(
        email,
        password
      );

      /**
       * 💾 Guardar sesión
       */
      saveLogin(
        data.data.user,
        data.data.token
      );

      /**
       * ✅ Mensaje
       */
      setMessage(
        `Bienvenido ${data.data.user.name}`
      );

    } catch (error) {

      console.error(error);

      setMessage(
        "Error al iniciar sesión"
      );
    }
  };

  /**
   * ✅ SI HAY USER
   * mostrar dashboard
   */
  if (user) {

    return (

      <main className="min-h-screen flex items-center justify-center bg-gray-100">

        <Dashboard />

      </main>
    );
  }

  /**
   * 🔐 SI NO HAY USER
   * mostrar login
   */
  return (

    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center">
          Sistema de Fichaje
        </h1>

        <div className="mt-8 flex flex-col gap-4">

          <input
            type="email"
            placeholder="Email"
            className="border rounded-lg p-3"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded-lg p-3"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            onClick={handleLogin}
            className="bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition"
          >
            Ingresar
          </button>

          {
            message && (
              <p className="text-center">
                {message}
              </p>
            )
          }

        </div>

      </div>

    </main>
  );
}