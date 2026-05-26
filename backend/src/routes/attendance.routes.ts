/* ========================================================= */
/* 📄 ARCHIVO: attendance.routes.ts                          */
/* ========================================================= */
/**
 * Módulo de asistencias y fichajes
 *
 * Este archivo administra todas las rutas
 * relacionadas con el control horario
 * del personal.
 *
 * Funcionalidades principales:
 *
 * ✔ Check-In
 * ✔ Check-Out
 * ✔ Historial personal
 * ✔ Attendance activa
 * ✔ Historial por empleado
 * ✔ Consulta global RRHH
 *
 *
 * Flujo operativo:
 *
 * Employee
 *     │
 *     ├── Check-In
 *     │       │
 *     │       ▼
 *     │   Attendance abierta
 *     │
 *     ├── Jornada activa
 *     │
 *     ├── Check-Out
 *     │       │
 *     │       ▼
 *     │   Jornada cerrada
 *     │
 *     └── RRHH
 *             │
 *             ├── presentes
 *             ├── tardanzas
 *             ├── ausencias
 *             ├── horas extra
 *             └── auto cierre
 *
 *
 * Funciones utilizadas:
 *
 * Router()
 * → crea módulo Express
 *
 * authMiddleware()
 * → valida JWT
 *
 * authorizeRoles()
 * → controla permisos
 *
 * attendanceController
 * → ejecuta lógica de negocio
 *
 *
 * Roles:
 *
 * employee
 * supervisor
 * admin
 *
 *
 * Seguridad:
 *
 * Employee:
 * - checkIn
 * - checkOut
 * - historial propio
 *
 * Supervisor:
 * - historial empleados
 *
 * Admin:
 * - acceso completo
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
import * as attendanceController
from "../controllers/attendance.controller";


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
from "../middlewares/authorize.middleware";


/* ========================================================= */
/* 🚀 ROUTER INSTANCE                                        */
/* ========================================================= */

const router =
  Router();


/* ========================================================= */
/* 🟢 CHECK-IN                                               */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /attendance/check-in
 *
 * Función:
 *
 * Registrar ingreso laboral
 *
 * Flujo:
 *
 * 1️⃣ Verificar JWT
 *
 * 2️⃣ Buscar attendance abierta
 *
 * 3️⃣ Validar turno
 *
 * 4️⃣ Calcular tardanza
 *
 * 5️⃣ Crear attendance
 *
 * Resultado:
 *
 * ✔ attendance abierta
 * ✔ estado PRESENT o LATE
 */
router.post(

  "/check-in",

  authMiddleware,

  attendanceController.checkIn

);


/* ========================================================= */
/* 🔴 CHECK-OUT                                              */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /attendance/check-out
 *
 * Función:
 *
 * Registrar egreso laboral
 *
 * Flujo:
 *
 * 1️⃣ Buscar attendance activa
 *
 * 2️⃣ Calcular minutos trabajados
 *
 * 3️⃣ Evaluar salida anticipada
 *
 * 4️⃣ Evaluar horas extra
 *
 * 5️⃣ Actualizar estado
 *
 * Resultado:
 *
 * ✔ jornada cerrada
 */
router.post(

  "/check-out",

  authMiddleware,

  attendanceController.checkOut

);


/* ========================================================= */
/* 📊 HISTORIAL PERSONAL                                     */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /attendance/me
 *
 * Devuelve:
 *
 * ✔ historial usuario logueado
 *
 * Uso:
 *
 * - panel empleado
 * - reportes personales
 * - auditoría
 */
router.get(

  "/me",

  authMiddleware,

  attendanceController.getMyAttendance

);


/* ========================================================= */
/* 🟢 ATTENDANCE ABIERTA                                     */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /attendance/me/open
 *
 * Función:
 *
 * Consultar si existe
 * jornada activa
 *
 * Devuelve:
 *
 * ✔ attendance abierta
 *
 * o
 *
 * ❌ null
 *
 * Utilizado por frontend:
 *
 * Mostrar:
 *
 * Check-In
 *
 * o
 *
 * Check-Out
 */
router.get(

  "/me/open",

  authMiddleware,

  attendanceController.getOpenAttendance

);


/* ========================================================= */
/* 📊 HISTORIAL POR USUARIO                                  */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /attendance/user/:userId
 *
 * Función:
 *
 * Consultar historial
 * de cualquier empleado
 *
 * Acceso:
 *
 * ✔ admin
 * ✔ supervisor
 *
 * Uso:
 *
 * RRHH
 * reportes
 * auditorías
 */
router.get(

  "/user/:userId",

  /**
   * 🔐 Validar sesión
   */
  authMiddleware,

  /**
   * 👑 Permisos
   */
  authorizeRoles([
    "admin",
    "supervisor",
  ]),

  /**
   * 🎮 Controller
   */
  attendanceController.getUserAttendances

);


/* ========================================================= */
/* 📊 TODAS LAS ASISTENCIAS                                  */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /attendance
 *
 * Función:
 *
 * Obtener todas las
 * asistencias registradas
 *
 * Uso:
 *
 * ✔ RRHH
 * ✔ Dashboard
 * ✔ estadísticas
 * ✔ exportación futura
 *
 * Acceso:
 *
 * SOLO ADMIN
 */
router.get(

  "/",

  authMiddleware,

  authorizeRoles([
    "admin",
  ]),

  attendanceController.getAllAttendances

);


/* ========================================================= */
/* 📤 EXPORT ROUTER                                          */
/* ========================================================= */

/**
 * Exporta módulo Attendance
 * para registrar en app.ts
 */
export default router;