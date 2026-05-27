/* ========================================================= */
/* 📄 AUTH SERVICE                                            */
/* ========================================================= */

/**
 * Servicio frontend
 * de autenticación
 *
 * Responsabilidades:
 *
 * ✔ Ejecutar login
 * ✔ Consumir backend
 * ✔ Tipar respuestas
 * ✔ Centralizar auth
 *
 * Flujo:
 *
 * Login Page
 *
 * ↓
 *
 * auth.service
 *
 * ↓
 *
 * axios
 *
 * ↓
 *
 * /auth/login
 *
 * ↓
 *
 * Backend
 *
 * ↓
 *
 * JWT + User
 */


/* ========================================================= */
/* 📦 IMPORTS                                                 */
/* ========================================================= */

import api
from "@/lib/axios";

import {

  LoginResponse,

}

from "@/types/auth.types";


/* ========================================================= */
/* 🔐 LOGIN                                                   */
/* ========================================================= */

/**
 * Autenticar usuario
 *
 * Entrada:
 *
 * email
 * password
 *
 * Salida:
 *
 * {
 *   success,
 *   data:{
 *      user,
 *      token
 *   }
 * }
 */
export const login =
async (

  email:
    string,

  password:
    string

):

Promise<
LoginResponse
> => {

  /**
   * =====================================
   * 🌐 REQUEST BACKEND
   * =====================================
   */
  const response =

    await api.post(

      "/auth/login",

      {

        email,

        password,

      }

    );



  /**
   * =====================================
   * 📤 RESPUESTA
   * =====================================
   */
  return response.data;

};