/* ========================================================= */
/* 📄 ARCHIVO: apiResponse.ts                                */
/* ========================================================= */
/**
 * Utilidades centralizadas para respuestas HTTP
 *
 * Este módulo permite estandarizar todas las respuestas
 * enviadas desde controllers y middlewares.
 *
 * Objetivos:
 *
 * ✔ Unificar formato JSON
 * ✔ Evitar respuestas distintas entre endpoints
 * ✔ Facilitar mantenimiento
 * ✔ Simplificar frontend
 * ✔ Mejorar escalabilidad
 *
 * Formato éxito:
 *
 * {
 *   success: true,
 *   data: {...}
 * }
 *
 * Formato error:
 *
 * {
 *   success: false,
 *   message: "...",
 *   errors: [...]
 * }
 *
 * Utilizado por:
 *
 * - Controllers
 * - Middlewares
 * - Error Handler
 * - Servicios RRHH
 * - Attendance
 * - Auth
 */
/* ========================================================= */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import { Response } from "express";


/* ========================================================= */
/* ✅ RESPUESTA EXITOSA                                      */
/* ========================================================= */

/**
 * Genera respuestas HTTP exitosas
 *
 * Parámetros:
 *
 * res
 * → objeto Response de Express
 *
 * data
 * → información devuelta
 *
 * statusCode
 * → código HTTP
 *
 * Valor por defecto:
 *
 * 200 OK
 *
 * Ejemplo:
 *
 * return successResponse(
 *   res,
 *   employee
 * );
 *
 * Resultado:
 *
 * {
 *   success:true,
 *   data:{...}
 * }
 */
export const successResponse = (

  res: Response,

  data: any,

  statusCode = 200

) => {

  return res
    .status(
      statusCode
    )

    .json({

      success: true,

      data,

    });

};


/* ========================================================= */
/* ❌ RESPUESTA ERROR                                        */
/* ========================================================= */

/**
 * Genera respuestas de error estandarizadas
 *
 * Parámetros:
 *
 * res
 * → objeto Response
 *
 * message
 * → descripción del error
 *
 * statusCode
 * → código HTTP
 *
 * errors
 * → información adicional opcional
 *
 * Valor por defecto:
 *
 * 500
 *
 * Ejemplo:
 *
 * return errorResponse(
 *   res,
 *   "Empleado no encontrado",
 *   404
 * );
 *
 * Resultado:
 *
 * {
 *   success:false,
 *   message:"Empleado no encontrado"
 * }
 *
 * Ejemplo con detalles:
 *
 * {
 *   success:false,
 *   message:"Validación fallida",
 *   errors:[...]
 * }
 */
export const errorResponse = (

  res: Response,

  message: string,

  statusCode = 500,

  errors?: any

) => {

  return res
    .status(
      statusCode
    )

    .json({

      success: false,

      message,

      /**
       * Solo agrega errores
       * si existen
       */
      ...(errors && {

        errors,

      }),

    });

};