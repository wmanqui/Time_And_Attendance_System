/* ========================================================= */
/* 📄 ARCHIVO: users.controller.ts                           */
/* ========================================================= */
/**
 * Controlador de usuarios técnicos
 *
 * Este módulo administra operaciones
 * sobre la entidad User.
 *
 * IMPORTANTE:
 *
 * Este controlador NO maneja empleados
 * reales del sistema.
 *
 * Los empleados deben crearse desde:
 *
 * POST /employees
 *
 *
 * Este módulo queda reservado para:
 *
 * ✔ Administradores
 * ✔ Usuarios técnicos
 * ✔ Pruebas
 * ✔ Cuentas especiales
 * ✔ Desarrollo
 *
 *
 * Responsabilidades:
 *
 * createUser()
 * → crear usuarios técnicos
 *
 * getUsers()
 * → listar usuarios existentes
 *
 *
 * Flujo:
 *
 * Request
 *     │
 *     ▼
 * users.controller
 *     │
 *     ▼
 * users.service
 *     │
 *     ▼
 * Prisma
 *     │
 *     ▼
 * PostgreSQL
 *
 *
 * Funciones utilizadas:
 *
 * Request
 * → leer parámetros enviados
 *
 * Response
 * → devolver resultado
 *
 * NextFunction
 * → enviar errores al middleware
 *
 * successResponse()
 * → normalizar respuestas API
 *
 * userService
 * → lógica de negocio
 *
 *
 * Futuras ampliaciones:
 *
 * updateUser()
 *
 * deleteUser()
 *
 * resetPassword()
 *
 * changeRole()
 */
/* ========================================================= */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {

  Request,

  Response,

  NextFunction,

}
from "express";


/**
 * 🧠 Servicios usuarios
 */
import * as userService
from "../services/users.service";


/**
 * 📤 Respuestas estandarizadas
 */
import {
  successResponse
}
from "../utils/apiResponse";


/* ========================================================= */
/* 👤 CREAR USUARIO TÉCNICO                                  */
/* ========================================================= */

/**
 * Endpoint asociado:
 *
 * POST /users
 *
 * Función:
 *
 * Crear usuario técnico
 *
 * Uso permitido:
 *
 * ✔ admin
 * ✔ pruebas
 * ✔ cuentas especiales
 *
 * NO usar para empleados:
 *
 * Empleados reales:
 *
 * POST /employees
 *
 *
 * Entrada esperada:
 *
 * {
 *   email,
 *   password,
 *   role
 * }
 *
 * Flujo:
 *
 * 1️⃣ Obtener body
 *
 * 2️⃣ Ejecutar servicio
 *
 * 3️⃣ Crear usuario
 *
 * 4️⃣ Devolver resultado
 */
export const createUser =
async (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /* =============================== */
    /* 📥 BODY                         */
    /* =============================== */

    const {

      email,

      password,

      role,

    } = req.body;


    /* =============================== */
    /* 🧠 SERVICE                      */
    /* =============================== */

    const user =
      await userService.createUser(

        email,

        password,

        role

      );


    /* =============================== */
    /* ✅ RESPONSE                     */
    /* =============================== */

    return successResponse(

      res,

      user,

      201

    );

  }

  catch (error) {

    /* =============================== */
    /* 🚨 ERROR GLOBAL                 */
    /* =============================== */

    next(error);

  }

};


/* ========================================================= */
/* 📄 OBTENER USUARIOS                                       */
/* ========================================================= */

/**
 * Endpoint asociado:
 *
 * GET /users
 *
 * Función:
 *
 * Obtener listado de usuarios
 *
 * Incluye:
 *
 * ✔ usuario login
 * ✔ employee asociado
 *
 * Uso:
 *
 * admin
 * auditorías
 * mantenimiento
 *
 * Flujo:
 *
 * 1️⃣ Consultar service
 *
 * 2️⃣ Obtener usuarios
 *
 * 3️⃣ Limpiar passwords
 *
 * 4️⃣ Responder
 */
export const getUsers =
async (

  _req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /* =============================== */
    /* 🧠 SERVICE                      */
    /* =============================== */

    const users =
      await userService.getUsers();


    /* =============================== */
    /* ✅ RESPONSE                     */
    /* =============================== */

    return successResponse(

      res,

      users

    );

  }

  catch (error) {

    /* =============================== */
    /* 🚨 ERROR GLOBAL                 */
    /* =============================== */

    next(error);

  }

};


/* ========================================================= */
/* 🔚 FIN DEL CONTROLADOR                                    */
/* ========================================================= */