"use client";

/* ========================================================= */
/* 📄 HOME PAGE                                              */
/* ========================================================= */

/**
 * Página principal del sistema
 * de fichaje
 *
 * Responsabilidades:
 *
 * ✔ Mostrar login
 * ✔ Ejecutar autenticación
 * ✔ Guardar sesión
 * ✔ Mostrar dashboard
 * ✔ Manejar mensajes UI
 *
 * Flujo:
 *
 * Usuario NO autenticado
 *
 * ↓
 *
 * Login
 *
 * ↓
 *
 * auth.service
 *
 * ↓
 *
 * AuthContext
 *
 * ↓
 *
 * Dashboard
 *
 * Estados utilizados:
 *
 * email
 * password
 * message
 *
 * Contextos:
 *
 * useAuth()
 *
 * Componentes:
 *
 * Dashboard
 */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {
  useState,
}
from "react";

import {
  login,
}
from "@/services/auth.service";

import {
  useAuth,
}
from "@/contexts/AuthContext";

import Dashboard
from "@/components/dashboard/Dashboard";


/* ========================================================= */
/* 🏠 HOME PAGE                                              */
/* ========================================================= */

export default function HomePage() {

  /**
   * =====================================
   * 🔐 CONTEXTO AUTH
   * =====================================
   */
  const {

    user,

    login: saveLogin,

  } = useAuth();



  /**
   * =====================================
   * 📥 ESTADOS LOGIN
   * =====================================
   */
  const [

    email,

    setEmail,

  ] = useState("");



  const [

    password,

    setPassword,

  ] = useState("");



  /**
   * =====================================
   * 📢 MENSAJES UI
   * =====================================
   */
  const [

    message,

    setMessage,

  ] = useState("");



  /**
   * =====================================
   * 🔐 LOGIN
   * =====================================
   *
   * Flujo:
   *
   * 1️⃣ Enviar credenciales
   * 2️⃣ Obtener JWT
   * 3️⃣ Guardar sesión
   * 4️⃣ Mostrar dashboard
   */
  const handleLogin =
  async () => {

    try {

      /**
       * 🌐 Login backend
       */
      const data =
        await login(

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
       * ✅ Mensaje éxito
       */
      setMessage(

        `Bienvenido ${

          data.data.user.name

        }`
      );

    }

    catch (error) {

      console.error(
        error
      );

      /**
       * ❌ Error login
       */
      setMessage(
        "Error al iniciar sesión"
      );

    }

  };



  /**
   * =====================================
   * 📊 DASHBOARD
   * =====================================
   *
   * Si existe usuario:
   *
   * mostrar sistema
   */
  if (user) {

    return (

      <main
      className="

      min-h-screen

      flex

      items-center

      justify-center

      bg-gray-100

      "
      >

        <Dashboard />

      </main>

    );
  }



  /**
   * =====================================
   * 🔐 LOGIN VIEW
   * =====================================
   */
  return (

    <main
    className="

    min-h-screen

    flex

    items-center

    justify-center

    bg-gray-100

    "
    >

      <div
      className="

      bg-white

      p-10

      rounded-2xl

      shadow-lg

      w-[400px]

      "
      >

        {/* ========================== */}
        {/* 🏷 TÍTULO                  */}
        {/* ========================== */}

        <h1
        className="

        text-3xl

        font-bold

        text-center

        "
        >

          Sistema de Fichaje

        </h1>



        {/* ========================== */}
        {/* 📥 FORM LOGIN             */}
        {/* ========================== */}

        <div
        className="

        mt-8

        flex

        flex-col

        gap-4

        "
        >

          <input

            type="email"

            placeholder="Email"

            className="

            border

            rounded-lg

            p-3

            "

            value={email}

            onChange={(e)=>

              setEmail(
                e.target.value
              )

            }

          />



          <input

            type="password"

            placeholder="Password"

            className="

            border

            rounded-lg

            p-3

            "

            value={password}

            onChange={(e)=>

              setPassword(
                e.target.value
              )

            }

          />



          {/* ====================== */}
          {/* 🔐 BOTÓN LOGIN         */}
          {/* ====================== */}

          <button

            onClick={
              handleLogin
            }

            className="

            bg-black

            text-white

            p-3

            rounded-lg

            hover:bg-gray-800

            transition

            "

          >

            Ingresar

          </button>



          {/* ====================== */}
          {/* 📢 MENSAJES UI         */}
          {/* ====================== */}

          {

            message && (

              <p
              className="

              text-center

              "
              >

                {message}

              </p>

            )

          }

        </div>

      </div>

    </main>

  );

}