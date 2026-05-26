/* ========================================================= */
/* 📄 ARCHIVO: autoClose.routes.ts                           */
/* ========================================================= */
/**
 * Módulo de rutas para cierre automático
 * de jornadas laborales
 *
 * Este archivo administra la ejecución manual
 * del proceso AutoClose.
 *
 * Función principal:
 *
 * Revisar attendances abiertas y cerrar
 * automáticamente aquellas jornadas donde
 * el empleado no realizó CheckOut.
 *
 * Flujo ejecutado:
 *
 * 1️⃣ Buscar attendances abiertas
 *
 * 2️⃣ Obtener turno del empleado
 *
 * 3️⃣ Calcular hora esperada de salida
 *
 * 4️⃣ Generar CheckOut automático
 *
 * 5️⃣ Calcular minutos trabajados
 *
 * 6️⃣ Actualizar estado:
 *
 * AUTO_CLOSED
 *
 * Impacta sobre:
 *
 * Attendance
 * ├── checkOut
 * ├── workedMinutes
 * ├── dailyStatus
 * └── completedShift
 *
 * Funciones utilizadas:
 *
 * Router()
 * → crea rutas Express
 *
 * runAutoClose()
 * → ejecuta proceso de cierre
 *
 * Uso previsto:
 *
 * ✔ ejecución manual
 * ✔ pruebas
 * ✔ administración
 * ✔ tareas programadas futuras
 *
 * Futuro recomendado:
 *
 * POST /auto-close/run
 *
 * GET /auto-close/status
 *
 * GET /auto-close/history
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
 * 🎮 Controller AutoClose
 */
import {
  runAutoClose
}
from "../controllers/autoClose.controller";


/* ========================================================= */
/* 🚀 ROUTER INSTANCE                                        */
/* ========================================================= */

const router =
  Router();


/* ========================================================= */
/* 🤖 EJECUTAR AUTOCIERRE                                    */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /auto-close/run
 *
 * Función:
 *
 * Ejecuta manualmente
 * el cierre automático
 * de jornadas abiertas
 *
 * Resultado esperado:
 *
 * ✔ checkOut generado
 * ✔ minutos trabajados
 * ✔ estado AUTO_CLOSED
 * ✔ jornada cerrada
 *
 * Ejemplo:
 *
 * Empleado:
 *
 * CheckIn:
 * 08:00
 *
 * Sin CheckOut:
 * true
 *
 * Turno:
 * salida 17:00
 *
 * Resultado:
 *
 * CheckOut:
 * 17:00
 *
 * Estado:
 * AUTO_CLOSED
 */
router.post(

  "/run",

  /**
   * 🎮 Controller
   */
  runAutoClose

);


/* ========================================================= */
/* 📤 EXPORT ROUTER                                          */
/* ========================================================= */

/**
 * Exporta módulo AutoClose
 * para registrar en app.ts
 */
export default router;