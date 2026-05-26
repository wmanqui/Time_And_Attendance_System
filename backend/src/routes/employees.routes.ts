/* ========================================================= */
/* 📄 ARCHIVO: employees.routes.ts                           */
/* ========================================================= */
/**
 * Módulo de rutas para gestión de empleados
 *
 * Este archivo administra todas las operaciones
 * relacionadas con el personal del sistema.
 *
 * Employee representa:
 *
 * ✔ nombre real
 * ✔ DNI
 * ✔ puesto
 * ✔ fecha ingreso
 * ✔ turno asignado
 * ✔ vínculo con User
 *
 * Relación:
 *
 * User
 * └── login
 * └── permisos
 * └── autenticación
 *
 * Employee
 * └── datos laborales
 * └── turnos
 * └── RRHH
 *
 * Funciones utilizadas:
 *
 * Router()
 * → crea grupo de rutas Express
 *
 * validate()
 * → valida body usando Zod
 *
 * authMiddleware()
 * → verifica JWT
 *
 * authorizeRoles()
 * → restringe acceso por rol
 *
 * employeeController
 * → ejecuta lógica de negocio
 *
 * Seguridad actual:
 *
 * SOLO ADMIN:
 *
 * - crear empleados
 * - consultar empleados
 * - editar empleados
 * - eliminar empleados
 * - asignar turnos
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
import * as employeeController
from "../controllers/employees.controller";


/**
 * ✅ Validaciones
 */
import {
  validate
}
from "../middlewares/validate.middleware";

import {
  createEmployeeSchema
}
from "../validators/employee.validator";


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
/* 👤 CREAR EMPLEADO                                         */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /employees
 *
 * Función:
 *
 * Crea:
 *
 * ✔ User
 * ✔ Employee
 * ✔ vínculo entre ambos
 *
 * Seguridad:
 *
 * ✔ JWT obligatorio
 * ✔ Solo ADMIN
 */
router.post(

  "/",

  /**
   * 🔐 Validar sesión
   */
  authMiddleware,

  /**
   * 👑 Solo administrador
   */
  authorizeRoles(
    "admin"
  ),

  /**
   * ✅ Validar datos
   */
  validate(
    createEmployeeSchema
  ),

  /**
   * 🎮 Controller
   */
  employeeController.createEmployee

);


/* ========================================================= */
/* 📄 OBTENER EMPLEADOS                                      */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /employees
 *
 * Devuelve:
 *
 * ✔ datos Employee
 * ✔ datos User
 * ✔ turno asignado
 *
 * Utilizado por:
 *
 * - RRHH
 * - Dashboard
 * - Panel admin
 * - Asignación turnos
 */
router.get(

  "/",

  authMiddleware,

  authorizeRoles(
    "admin"
  ),

  employeeController.getEmployees

);


/* ========================================================= */
/* 📄 OBTENER EMPLEADO POR ID                                */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /employees/:id
 *
 * Devuelve:
 *
 * ✔ Employee
 * ✔ User
 * ✔ Shift
 */
router.get(

  "/:id",

  authMiddleware,

  authorizeRoles(
    "admin"
  ),

  employeeController.getEmployeeById

);


/* ========================================================= */
/* ✏️ ACTUALIZAR EMPLEADO                                    */
/* ========================================================= */

/**
 * Endpoint:
 *
 * PUT /employees/:id
 *
 * Permite modificar:
 *
 * ✔ nombre
 * ✔ DNI
 * ✔ puesto
 * ✔ email
 */
router.put(

  "/:id",

  authMiddleware,

  authorizeRoles(
    "admin"
  ),

  employeeController.updateEmployee

);


/* ========================================================= */
/* 🗑 ELIMINAR EMPLEADO                                      */
/* ========================================================= */

/**
 * Endpoint:
 *
 * DELETE /employees/:id
 *
 * Elimina:
 *
 * ✔ attendances
 * ✔ employee
 * ✔ user
 *
 * Utiliza transacción
 * para evitar inconsistencias
 */
router.delete(

  "/:id",

  authMiddleware,

  authorizeRoles(
    "admin"
  ),

  employeeController.deleteEmployee

);


/* ========================================================= */
/* 🗓 ASIGNAR TURNO                                           */
/* ========================================================= */

/**
 * Endpoint:
 *
 * PUT /employees/:id/shift
 *
 * Función:
 *
 * Asigna turno laboral
 * a un empleado
 *
 * Impacta en:
 *
 * ✔ checkIn
 * ✔ tardanzas
 * ✔ ausencias automáticas
 * ✔ salida anticipada
 * ✔ horas extra
 * ✔ autocierre
 */
router.put(

  "/:id/shift",

  authMiddleware,

  authorizeRoles(
    "admin"
  ),

  employeeController.assignShift

);


/* ========================================================= */
/* 📤 EXPORT ROUTER                                          */
/* ========================================================= */

/**
 * Exporta módulo Employee
 * para registrar en app.ts
 */
export default router;