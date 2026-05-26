/* ========================================================= */
/* 📄 ERROR MIDDLEWARE                                       */
/* ========================================================= */

/**
 * Middleware global de manejo
 * de errores del sistema
 *
 * Responsabilidades:
 *
 * ✔ Capturar errores de validación
 * ✔ Capturar errores Prisma
 * ✔ Manejar errores inesperados
 * ✔ Unificar respuestas HTTP
 * ✔ Evitar duplicar try/catch
 * ✔ Centralizar logs
 *
 * Errores soportados:
 *
 * ┌──────────────────────────────────────┐
 * │ Zod                                 │
 * │ -> validaciones                     │
 * ├──────────────────────────────────────┤
 * │ Prisma                              │
 * │ -> UNIQUE                           │
 * │ -> restricciones BD                 │
 * ├──────────────────────────────────────┤
 * │ Genéricos                           │
 * │ -> errores internos                 │
 * └──────────────────────────────────────┘
 *
 * Flujo:
 *
 * Controller
 *
 * next(error)
 *
 * ↓
 *
 * errorHandler()
 *
 * ↓
 *
 * HTTP Response
 */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {
  Request,
  Response,
  NextFunction,
}
from "express";

import {
  ZodError,
  ZodIssue,
}
from "zod";


/* ========================================================= */
/* 🚨 GLOBAL ERROR HANDLER                                  */
/* ========================================================= */

/**
 * Middleware global
 * de errores
 *
 * Express reconoce este
 * middleware porque posee:
 *
 * error
 * req
 * res
 * next
 */
export const errorHandler = (

  error: any,

  _req: Request,

  res: Response,

  _next: NextFunction

) => {

  /**
   * =====================================
   * 🔥 Log interno
   * =====================================
   *
   * Utilizado para debugging
   */
  console.error(

    "🔥 Error capturado:",

    error
  );



  /**
   * =====================================
   * 🧠 VALIDACIÓN ZOD
   * =====================================
   *
   * Ejemplos:
   *
   * ✔ email inválido
   * ✔ nombre vacío
   * ✔ password corta
   */
  if (

    error instanceof ZodError

  ) {

    return res.status(400).json({

      success: false,

      message:
        "Error de validación",

      /**
       * Convertir errores
       * a formato amigable
       */
      errors:

        error.issues.map(

          (
            err: ZodIssue
          ) => ({

            field:
              err.path[0],

            message:
              err.message,

          })
        ),
    });
  }



  /**
   * =====================================
   * 🗄 ERROR PRISMA
   * =====================================
   *
   * Código:
   *
   * P2002
   *
   * Violación UNIQUE
   *
   * Ej:
   *
   * email repetido
   */
  if (

    error.code ===
    "P2002"

  ) {

    return res.status(400).json({

      success: false,

      message:
        "El email ya está registrado",
    });
  }



  /**
   * =====================================
   * 🚨 ERROR INTERNO
   * =====================================
   *
   * Captura:
   *
   * ✔ errores inesperados
   * ✔ fallos no controlados
   * ✔ excepciones generales
   *
   * Seguridad:
   *
   * No exponer detalles
   * internos del backend
   */
  return res.status(500).json({

    success: false,

    message:
      "Error interno del servidor",
  });

};