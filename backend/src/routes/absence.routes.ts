/* ========================================================= */
/* 📄 ARCHIVO: absence.routes.ts                             */
/* ========================================================= */
/**
 * Módulo de gestión de ausencias
 *
 * Este archivo administra las rutas
 * relacionadas con generación y control
 * de ausencias automáticas.
 *
 * Funcionalidades:
 *
 * ✔ Generar ausencias manualmente
 * ✔ Ejecutar validación inmediata
 * ✔ Forzar revisión RRHH
 * ✔ Probar lógica de tolerancias
 *
 *
 * Flujo actual:
 *
 * Employee
 *      │
 *      ├── Tiene turno asignado
 *      │
 *      ├── No realiza Check-In
 *      │
 *      ├── Supera:
 *      │       startTime
 *      │       +
 *      │       absenceAfterMinutes
 *      │
 *      ▼
 * Ausencia automática
 *
 *
 * Ejemplo:
 *
 * Turno:
 *
 * Entrada:
 * 08:00
 *
 * Tolerancia:
 * 10 min
 *
 * Ventana ausencia:
 * 60 min
 *
 * Resultado:
 *
 * 08:10
 * → LATE
 *
 * 09:00
 * → ABSENT
 *
 *
 * Funciones utilizadas:
 *
 * Router()
 * → crea grupo de rutas Express
 *
 * generateAbsences()
 * → ejecuta proceso automático
 *
 *
 * Modos de ejecución:
 *
 * 1️⃣ Manual
 *
 * POST /absence/generate
 *
 * 2️⃣ Scheduler automático
 *
 * Job periódico
 *
 * 3️⃣ RRHH
 *
 * revisión bajo demanda
 *
 *
 * Futuras ampliaciones:
 *
 * GET /absence
 *
 * GET /absence/pending
 *
 * PUT /absence/justify
 *
 * GET /absence/report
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
 * 🎮 Controller ausencias
 */
import {
  generateAbsences
}
from "../controllers/absence.controller";


/* ========================================================= */
/* 🚀 ROUTER INSTANCE                                        */
/* ========================================================= */

const router =
  Router();


/* ========================================================= */
/* 🚫 GENERAR AUSENCIAS                                      */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /absence/generate
 *
 * Función:
 *
 * Ejecutar manualmente
 * el generador de ausencias
 *
 * Flujo:
 *
 * 1️⃣ Obtener empleados
 *
 * 2️⃣ Verificar turno asignado
 *
 * 3️⃣ Buscar attendance del día
 *
 * 4️⃣ Validar ausencia previa
 *
 * 5️⃣ Calcular límite:
 *
 * startTime
 *
 * +
 *
 * absenceAfterMinutes
 *
 * 6️⃣ Crear ausencia automática
 *
 * Resultado:
 *
 * ✔ ausencia creada
 *
 * o
 *
 * ✔ empleado presente
 *
 * o
 *
 * ✔ ausencia existente
 */
router.post(

  "/generate",

  /**
   * 🎮 Ejecutar proceso
   */
  generateAbsences

);


/* ========================================================= */
/* 📤 EXPORT ROUTER                                          */
/* ========================================================= */

/**
 * Exporta módulo Absence
 * para registrar en app.ts
 */
export default router;