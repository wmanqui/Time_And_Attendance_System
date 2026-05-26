/* ========================================================= */
/* 📄 ARCHIVO: rrhhSummary.routes.ts                         */
/* ========================================================= */
/**
 * Módulo de rutas para estadísticas RRHH
 *
 * Este archivo expone endpoints utilizados
 * por el panel de Recursos Humanos.
 *
 * Actualmente incluye:
 *
 * ✔ Resumen diario
 *
 * El resumen diario devuelve:
 *
 * - empleados presentes hoy
 * - empleados actualmente en planta
 * - tardanzas
 * - ausencias
 * - salidas anticipadas
 * - horas extra
 * - autocierres
 *
 * Funciones utilizadas:
 *
 * Router()
 * → crea grupo de endpoints Express
 *
 * dailySummary()
 * → obtiene métricas del día actual
 *
 * Futuras ampliaciones sugeridas:
 *
 * GET /rrhh/weekly
 * → resumen semanal
 *
 * GET /rrhh/monthly
 * → resumen mensual
 *
 * GET /rrhh/overtime
 * → horas extra
 *
 * GET /rrhh/absences
 * → ausencias
 *
 * GET /rrhh/productivity
 * → indicadores operativos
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
 * 🎮 Controller RRHH
 */
import {
  dailySummary
}
from
"../controllers/rrhhSummary.controller";


/* ========================================================= */
/* 🚀 ROUTER INSTANCE                                        */
/* ========================================================= */

const router =
  Router();


/* ========================================================= */
/* 📊 RESUMEN DIARIO RRHH                                    */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /rrhh/daily
 *
 * Función:
 *
 * Devuelve estadísticas
 * correspondientes al día actual
 *
 * Información incluida:
 *
 * ✔ presentes hoy
 * ✔ empleados en planta
 * ✔ tardanzas
 * ✔ ausencias
 * ✔ salidas anticipadas
 * ✔ horas extra
 * ✔ jornadas autocerradas
 *
 * Utilizado por:
 *
 * - Dashboard RRHH
 * - Panel administrativo
 * - KPIs diarios
 */
router.get(

  "/daily",

  /**
   * 🎮 Controller
   */
  dailySummary

);


/* ========================================================= */
/* 📤 EXPORT ROUTER                                          */
/* ========================================================= */

/**
 * Exporta módulo RRHH
 * para ser registrado
 * en app.ts
 */
export default router;