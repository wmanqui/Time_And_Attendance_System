/* ========================================================= */
/* 📄 ARCHIVO: shifts.routes.ts                              */
/* ========================================================= */
/**
 * Módulo de rutas para gestión de turnos
 *
 * Este archivo administra los endpoints relacionados
 * con horarios laborales del sistema.
 *
 * El modelo Shift define:
 *
 * ✔ Hora entrada
 * ✔ Hora salida
 * ✔ Tolerancia tardanza
 * ✔ Salida anticipada
 * ✔ Tiempo para ausencia automática
 *
 * Los turnos se asignan posteriormente
 * a cada empleado:
 *
 * Employee
 * └── shiftId
 *
 * Funciones utilizadas:
 *
 * Router()
 * → crea grupo de rutas Express
 *
 * authMiddleware()
 * → valida JWT
 *
 * authorizeRoles()
 * → restringe acceso por rol
 *
 * shiftController
 * → ejecuta lógica de negocio
 *
 * Seguridad:
 *
 * Actualmente:
 *
 * SOLO ADMIN
 *
 * puede:
 *
 * - crear turnos
 * - consultar turnos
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
import * as shiftController
from "../controllers/shifts.controller";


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
/* 🗓 CREAR TURNO                                             */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /shift
 *
 * Función:
 *
 * Crear un nuevo turno laboral
 *
 * Ejemplo:
 *
 * Nombre:
 * Mañana
 *
 * Entrada:
 * 08:00
 *
 * Salida:
 * 17:00
 *
 * Tolerancia:
 * 10 min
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
   * 🎮 Controller
   */
  shiftController.createShift

);


/* ========================================================= */
/* 📄 OBTENER TURNOS                                         */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /shift
 *
 * Función:
 *
 * Devuelve:
 *
 * ✔ lista de turnos
 * ✔ empleados asignados
 *
 * Utilizado por:
 *
 * - RRHH
 * - Asignación de turnos
 * - Dashboard
 * - Formularios
 *
 * Seguridad:
 *
 * ✔ JWT obligatorio
 * ✔ Solo ADMIN
 */
router.get(

  "/",

  /**
   * 🔐 Verificar login
   */
  authMiddleware,

  /**
   * 👑 Restringir acceso
   */
  authorizeRoles(
    "admin"
  ),

  /**
   * 🎮 Controller
   */
  shiftController.getShifts

);


/* ========================================================= */
/* 📤 EXPORT ROUTER                                          */
/* ========================================================= */

/**
 * Exporta módulo Shift
 * para registrarlo en app.ts
 */
export default router;