/* ========================================================= */
/* 📄 ARCHIVO: rrhhSummary.controller.ts                     */
/* ========================================================= */
/**
 * Controlador de métricas RRHH
 *
 * Este módulo administra las consultas
 * estadísticas utilizadas por el panel
 * de Recursos Humanos.
 *
 * Actualmente devuelve el resumen diario:
 *
 * ✔ Empleados que ingresaron hoy
 *
 * ✔ Personal presente en planta
 *
 * ✔ Tardanzas
 *
 * ✔ Ausencias
 *
 * ✔ Salidas anticipadas
 *
 * ✔ Horas extra
 *
 * ✔ Jornadas auto cerradas
 *
 *
 * Flujo:
 *
 * Frontend Dashboard
 *          │
 *          ▼
 * rrhhSummary.controller
 *          │
 *          ▼
 * rrhhSummary.service
 *          │
 *          ▼
 * Prisma
 *          │
 *          ▼
 * PostgreSQL
 *
 *
 * Funciones utilizadas:
 *
 * Request
 * → lectura HTTP
 *
 * Response
 * → devolución JSON
 *
 * getDailySummary()
 * → obtiene métricas diarias
 *
 *
 * Endpoint asociado:
 *
 * GET /rrhh/daily
 *
 *
 * Futuras ampliaciones:
 *
 * getWeeklySummary()
 *
 * getMonthlySummary()
 *
 * getEmployeeStats()
 *
 * exportRRHHReport()
 *
 * dashboardKPIs()
 */
/* ========================================================= */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {

  Request,

  Response,

}
from "express";


/**
 * 📊 Servicio RRHH
 */
import {

  getDailySummary

}
from "../services/rrhhSummary.service";


/* ========================================================= */
/* 📊 RESUMEN DIARIO RRHH                                    */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /rrhh/daily
 *
 *
 * Función:
 *
 * Obtener métricas operativas
 * correspondientes al día actual
 *
 *
 * Información generada:
 *
 * 👥 Ingresaron hoy
 *
 * 🏭 Personal actualmente en planta
 *
 * ⏰ Llegadas tarde
 *
 * 🚫 Ausencias
 *
 * 🚪 Salidas anticipadas
 *
 * ⏫ Horas extra
 *
 * 🤖 Auto cierre
 *
 *
 * Flujo:
 *
 * 1️⃣ Consultar servicio RRHH
 *
 * 2️⃣ Obtener estadísticas
 *
 * 3️⃣ Armar respuesta JSON
 *
 * 4️⃣ Enviar al dashboard
 */
export const dailySummary =
async (

  _req: Request,

  res: Response

) => {

  /* ============================== */
  /* 📊 OBTENER RESUMEN             */
  /* ============================== */

  const result =
    await getDailySummary();


  /* ============================== */
  /* 📤 RESPUESTA                   */
  /* ============================== */

  res.json({

    success: true,

    data: result,

  });

};


/* ========================================================= */
/* 🔚 FIN CONTROLADOR RRHH                                   */
/* ========================================================= */