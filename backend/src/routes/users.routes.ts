/* ========================================================= */
/* 📄 ARCHIVO: users.routes.ts                               */
/* ========================================================= */
/**
 * Módulo de rutas para usuarios técnicos (LEGACY)
 *
 * Este archivo administra endpoints relacionados
 * con el modelo User.
 *
 * IMPORTANTE:
 *
 * Actualmente el sistema utiliza:
 *
 * User
 * → login
 * → permisos
 * → autenticación
 * → roles
 *
 * Employee
 * → datos reales
 * → DNI
 * → puesto
 * → turnos
 *
 * Por este motivo:
 *
 * ⚠ createUser queda solamente para:
 *
 * - administradores
 * - usuarios técnicos
 * - pruebas
 * - compatibilidad
 *
 * El alta real de empleados debe realizarse mediante:
 *
 * POST /employees
 *
 * Funciones utilizadas:
 *
 * Router()
 * → crea grupo de endpoints
 *
 * validate()
 * → valida body mediante Zod
 *
 * authMiddleware()
 * → verifica JWT
 *
 * authorizeRoles()
 * → restringe acceso por rol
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
 * 🎮 Controllers
 */
import * as userController
from "../controllers/users.controller";


/**
 * ✅ Validaciones
 */
import {
  validate
}
from "../middlewares/validate.middleware";

import {
  createUserSchema
}
from "../validators/user.validator";


/**
 * 🔐 Seguridad
 */
import {
  authMiddleware
}
from "../middlewares/auth.middleware";

import {
  authorizeRoles
}
from "../middlewares/role.middleware";


/* ========================================================= */
/* 🚀 ROUTER INSTANCE                                        */
/* ========================================================= */

const router =
  Router();


/* ========================================================= */
/* 👤 CREAR USUARIO TÉCNICO (LEGACY)                         */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /users
 *
 * Uso:
 *
 * ✔ usuarios técnicos
 * ✔ pruebas
 * ✔ administradores
 *
 * NO usar para empleados reales
 *
 * Empleados:
 *
 * POST /employees
 *
 * Flujo:
 *
 * Request
 * → validate()
 * → controller
 * → service
 */
router.post(

  "/",

  /**
   * Validación Zod
   */
  validate(
    createUserSchema
  ),

  /**
   * Controller
   */
  userController.createUser

);


/* ========================================================= */
/* 📄 OBTENER USUARIOS                                       */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /users
 *
 * Seguridad:
 *
 * authMiddleware()
 * → valida JWT
 *
 * authorizeRoles()
 * → solo ADMIN
 *
 * Futuro:
 *
 * - incluir Employee
 * - ocultar lógica legacy
 * - migrar totalmente a empleados
 */
router.get(

  "/",

  /**
   * 🔐 Usuario autenticado
   */
  authMiddleware,

  /**
   * 👑 Solo admin
   */
  authorizeRoles(
    "admin"
  ),

  /**
   * 🎮 Controller
   */
  userController.getUsers

);


/* ========================================================= */
/* 📤 EXPORT ROUTER                                          */
/* ========================================================= */

/**
 * Exporta módulo Users
 * para registrar en app.ts
 */
export default router;