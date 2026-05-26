/* ========================================================= */
/* 📄 ARCHIVO: autoClose.controller.ts                       */
/* ========================================================= */
/**
 * Controlador de cierre automático
 *
 * Este módulo ejecuta el proceso encargado
 * de finalizar jornadas abiertas cuando
 * un empleado no realiza Check-Out.
 *
 * Objetivo:
 *
 * Evitar registros abiertos
 * indefinidamente.
 *
 *
 * Funcionalidades:
 *
 * ✔ Buscar fichadas abiertas
 *
 * ✔ Obtener turno asignado
 *
 * ✔ Calcular hora esperada salida
 *
 * ✔ Generar cierre automático
 *
 * ✔ Calcular minutos trabajados
 *
 * ✔ Marcar estado AUTO_CLOSED
 *
 *
 * Flujo:
 *
 * Request manual
 *      │
 *      ▼
 * autoClose.controller
 *      │
 *      ▼
 * autoClose.service
 *      │
 *      ▼
 * Attendance
 *      │
 *      ▼
 * Actualización BD
 *
 *
 * Casos típicos:
 *
 * Usuario olvidó fichar salida
 *
 * Corte eléctrico
 *
 * Navegador cerrado
 *
 * PC apagada
 *
 * Falla terminal fichaje
 *
 *
 * Endpoint:
 *
 * POST /auto-close/run
 *
 *
 * Futuras mejoras:
 *
 * autoCloseScheduler()
 *
 * closeSingleAttendance()
 *
 * closeByShift()
 *
 * nightlyAutoClose()
 *
 * logsAutoClose()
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
 * 🤖 Servicio cierre automático
 */
import {

  autoCloseAttendances

}
from "../services/autoClose.service";


/* ========================================================= */
/* 🤖 EJECUTAR AUTO CIERRE                                   */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /auto-close/run
 *
 *
 * Función:
 *
 * Ejecutar cierre automático
 * de jornadas abiertas
 *
 *
 * Flujo:
 *
 * 1️⃣ Buscar attendances abiertas
 *
 * 2️⃣ Obtener turno empleado
 *
 * 3️⃣ Calcular salida esperada
 *
 * 4️⃣ Cerrar jornada
 *
 * 5️⃣ Marcar AUTO_CLOSED
 *
 * 6️⃣ Guardar cambios
 *
 *
 * Respuesta:
 *
 * success
 *
 * cantidad cerradas
 */
export const runAutoClose =
async (

  _req: Request,

  res: Response

) => {

  /* ============================== */
  /* 🤖 EJECUTAR SERVICIO           */
  /* ============================== */

  const result =
    await autoCloseAttendances();


  /* ============================== */
  /* 📤 RESPONSE                    */
  /* ============================== */

  res.json({

    success: true,

    data: result,

  });

};


/* ========================================================= */
/* 🔚 FIN CONTROLADOR AUTO CLOSE                             */
/* ========================================================= */