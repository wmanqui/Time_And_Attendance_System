/* ========================================================= */
/* 📄 ARCHIVO: shifts.controller.ts                          */
/* ========================================================= */
/**
 * Controlador de turnos laborales
 *
 * Este módulo administra la lógica HTTP
 * relacionada con la entidad Shift.
 *
 * El turno laboral es uno de los elementos
 * principales del sistema ya que controla:
 *
 * ✔ Hora de ingreso esperada
 * ✔ Hora de egreso esperada
 * ✔ Tolerancia de llegada tarde
 * ✔ Salida anticipada
 * ✔ Ausencias automáticas
 * ✔ Horas extra
 * ✔ Auto cierre
 * ✔ Presencia en planta
 *
 *
 * Funciones disponibles:
 *
 * createShift()
 * → crear turno laboral
 *
 * getShifts()
 * → obtener turnos existentes
 *
 *
 * Flujo:
 *
 * Request
 *      │
 *      ▼
 * shifts.controller
 *      │
 *      ▼
 * shifts.service
 *      │
 *      ▼
 * Prisma
 *      │
 *      ▼
 * PostgreSQL
 *
 *
 * Funciones utilizadas:
 *
 * Request
 * → lectura body HTTP
 *
 * Response
 * → respuesta API
 *
 * NextFunction
 * → manejo errores global
 *
 * successResponse()
 * → normaliza respuestas
 *
 * shiftService
 * → lógica de negocio
 *
 *
 * Futuras ampliaciones:
 *
 * updateShift()
 *
 * deleteShift()
 *
 * assignEmployeeShift()
 *
 * getShiftEmployees()
 */
/* ========================================================= */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {

  Request,

  Response,

  NextFunction,

}
from "express";


/**
 * 🧠 Servicios de turnos
 */
import * as shiftService
from "../services/shifts.service";


/**
 * 📤 Respuestas API
 */
import {

  successResponse,

}
from "../utils/apiResponse";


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
 * Crear turno laboral
 *
 * Datos recibidos:
 *
 * name
 *
 * startTime
 *
 * endTime
 *
 * lateToleranceMinutes
 *
 * earlyExitToleranceMinutes
 *
 *
 * Ejemplo:
 *
 * Turno mañana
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
 * Salida anticipada:
 * 5 min
 *
 *
 * Flujo:
 *
 * 1️⃣ Leer body
 *
 * 2️⃣ Crear turno
 *
 * 3️⃣ Guardar BD
 *
 * 4️⃣ Responder
 */
export const createShift =
async (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /* ============================== */
    /* 📥 BODY                        */
    /* ============================== */

    const {

      name,

      startTime,

      endTime,

      lateToleranceMinutes,

      earlyExitToleranceMinutes,

    } = req.body;


    /* ============================== */
    /* 🧠 SERVICE                     */
    /* ============================== */

    const shift =
      await shiftService.createShift(

        name,

        startTime,

        endTime,

        lateToleranceMinutes,

        earlyExitToleranceMinutes

      );


    /* ============================== */
    /* ✅ RESPONSE                    */
    /* ============================== */

    return successResponse(

      res,

      shift,

      201

    );

  }

  catch (error) {

    /* ============================== */
    /* 🚨 ERROR GLOBAL                */
    /* ============================== */

    next(error);

  }

};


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
 * Obtener todos los turnos
 * registrados
 *
 * Incluye:
 *
 * ✔ datos turno
 *
 * ✔ empleados asociados
 *
 *
 * Uso:
 *
 * admin
 *
 * RRHH
 *
 * asignación de turnos
 *
 * dashboard
 *
 *
 * Flujo:
 *
 * 1️⃣ Consultar BD
 *
 * 2️⃣ Obtener turnos
 *
 * 3️⃣ Incluir empleados
 *
 * 4️⃣ Responder
 */
export const getShifts =
async (

  _req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /* ============================== */
    /* 🧠 SERVICE                     */
    /* ============================== */

    const shifts =
      await shiftService.getShifts();


    /* ============================== */
    /* ✅ RESPONSE                    */
    /* ============================== */

    return successResponse(

      res,

      shifts

    );

  }

  catch (error) {

    /* ============================== */
    /* 🚨 ERROR GLOBAL                */
    /* ============================== */

    next(error);

  }

};


/* ========================================================= */
/* 🔚 FIN CONTROLADOR TURNOS                                */
/* ========================================================= */