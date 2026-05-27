"use client";

/* ========================================================= */
/* 📄 USER INFO                                               */
/* ========================================================= */

/**
 * Componente de información
 * del usuario autenticado
 *
 * Responsabilidades:
 *
 * ✔ Mostrar nombre
 * ✔ Mostrar bienvenida
 * ✔ Centralizar información usuario
 *
 * Utilizado por:
 *
 * Dashboard
 *
 * Flujo:
 *
 * AuthContext
 *
 * ↓
 *
 * Dashboard
 *
 * ↓
 *
 * UserInfo
 *
 * Entrada:
 *
 * user
 *
 * Salida:
 *
 * Información visual
 *
 * ⚠ FUTURO:
 *
 * Este componente crecerá con:
 *
 * role
 * puesto
 * turno
 * estado laboral
 * foto perfil
 */


/* ========================================================= */
/* 📦 IMPORTS                                                 */
/* ========================================================= */

import {

  AuthUser,

}

from "@/types/auth.types";


/* ========================================================= */
/* 🧩 PROPS                                                   */
/* ========================================================= */

interface UserInfoProps {

  /**
   * 👤 Usuario autenticado
   */
  user:
    AuthUser
    |
    null;

}


/* ========================================================= */
/* 👤 USER INFO COMPONENT                                     */
/* ========================================================= */

export default function UserInfo({

  user,

}: UserInfoProps) {

  return (

    <div
    className="
    mt-6
    "
    >

      {/* ========================================= */}
      {/* 🏷 TÍTULO BIENVENIDA                      */}
      {/* ========================================= */}

      <p
      className="
      text-lg
      "
      >

        Bienvenido:

      </p>



      {/* ========================================= */}
      {/* 👤 NOMBRE USUARIO                         */}
      {/* ========================================= */}

      <p
      className="
      text-2xl
      font-semibold
      "
      >

        {user?.name}

      </p>

    </div>

  );

}