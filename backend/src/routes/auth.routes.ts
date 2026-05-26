/* ========================================================= */
/* 📄 ARCHIVO: auth.routes.ts                                */
/* ========================================================= */
/**
 * Módulo de autenticación del sistema
 *
 * Este archivo administra las rutas
 * relacionadas con acceso de usuarios.
 *
 * Responsabilidades:
 *
 * ✔ Login
 * ✔ Generación JWT
 * ✔ Inicio de sesión
 * ✔ Identificación de usuario
 * ✔ Entrega de permisos
 *
 * Flujo actual:
 *
 * Usuario
 * └── POST /auth/login
 *         │
 *         ▼
 * auth.controller
 *         │
 *         ▼
 * auth.service
 *         │
 *         ├── buscar usuario
 *         ├── validar contraseña
 *         ├── generar JWT
 *         └── devolver sesión
 *
 *
 * Respuesta esperada:
 *
 * {
 *   user:{
 *      id,
 *      name,
 *      email,
 *      role
 *   },
 *   token
 * }
 *
 * Funciones utilizadas:
 *
 * Router()
 * → crea grupo de rutas Express
 *
 * authController.login()
 * → ejecuta autenticación
 *
 * Roles soportados:
 *
 * employee
 * supervisor
 * rrhh
 * admin
 *
 * Futuras ampliaciones:
 *
 * POST /auth/logout
 *
 * POST /auth/refresh
 *
 * POST /auth/change-password
 *
 * POST /auth/recover
 */
/* ========================================================= */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {
  Router
}
from "express";


/**
 * 🎮 Controller autenticación
 */
import * as authController
from "../controllers/auth.controller";


/* ========================================================= */
/* 🚀 ROUTER INSTANCE                                        */
/* ========================================================= */

const router =
  Router();


/* ========================================================= */
/* 🔐 LOGIN                                                  */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /auth/login
 *
 * Función:
 *
 * Permite iniciar sesión
 * dentro del sistema
 *
 * Entrada:
 *
 * {
 *   email,
 *   password
 * }
 *
 * Proceso:
 *
 * 1️⃣ Buscar usuario
 *
 * 2️⃣ Verificar contraseña
 *
 * 3️⃣ Obtener Employee asociado
 *
 * 4️⃣ Generar JWT
 *
 * 5️⃣ Devolver sesión
 *
 * Resultado:
 *
 * token
 * usuario
 * rol
 */
router.post(

  "/login",

  /**
   * 🎮 Ejecutar login
   */
  authController.login

);


/* ========================================================= */
/* 📤 EXPORT ROUTER                                          */
/* ========================================================= */

/**
 * Exporta módulo Auth
 * para registrar en app.ts
 */
export default router;