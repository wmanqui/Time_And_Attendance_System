/* ========================================================= */
/* 📄 ABSENCE CONTROLLER                                     */
/* ========================================================= */

/**
 * Controlador de ausencias automáticas
 *
 * Responsabilidades:
 *
 * ✔ Ejecutar generación de ausencias
 * ✔ Invocar servicios de RRHH
 * ✔ Devolver respuestas HTTP
 * ✔ Mantener separación Controller / Service
 *
 * Este archivo NO contiene lógica de negocio.
 *
 * Flujo:
 *
 * Request HTTP
 *        ↓
 * absence.controller
 *        ↓
 * absence.service
 *        ↓
 * Prisma ORM
 *        ↓
 * PostgreSQL
 *
 * Funciones:
 *
 * generateAbsences()
 * → Ejecuta proceso automático
 * → Revisa empleados
 * → Detecta ausentes
 * → Genera registros
 */

import {
  Request,
  Response,
  NextFunction,
}
from "express";

import * as absenceService
from "../services/absence.service";

import {
  successResponse,
}
from "../utils/apiResponse";


/* ========================================================= */
/* 🚫 GENERAR AUSENCIAS                                      */
/* ========================================================= */

/**
 * Ejecutar generación automática
 * de ausencias del día
 *
 * Flujo:
 *
 * 1️⃣ Obtener empleados
 * 2️⃣ Revisar turnos asignados
 * 3️⃣ Verificar fichadas
 * 4️⃣ Detectar ausencias
 * 5️⃣ Crear registros automáticos
 *
 * Resultado:
 *
 * success = true
 *
 * data:
 * {
 *   success:true
 * }
 */
export const generateAbsences =
async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    /**
     * 🧠 Ejecutar servicio
     */
    const result =
      await absenceService
      .generateDailyAbsences();

    /**
     * ✅ Respuesta estándar
     */
    return successResponse(
      res,
      result
    );

  }
  catch (error) {

    /**
     * 🚨 Middleware global
     */
    next(error);

  }

};