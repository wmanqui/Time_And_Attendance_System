/* ========================================================= */
/* 📄 VALIDATE MIDDLEWARE                                    */
/* ========================================================= */

/**
 * Middleware genérico de validación usando Zod
 *
 * Responsabilidades:
 *
 * ✔ Validar body de requests
 * ✔ Reutilizar esquemas Zod
 * ✔ Centralizar validaciones
 * ✔ Evitar lógica repetida en controllers
 * ✔ Enviar errores al middleware global
 *
 * Uso:
 *
 * router.post(
 *   "/",
 *   validate(createUserSchema),
 *   controller
 * );
 *
 * Flujo:
 *
 * 1️⃣ Recibe esquema Zod
 * 2️⃣ Ejecuta parse()
 * 3️⃣ Reemplaza req.body validado
 * 4️⃣ Continúa ejecución
 * 5️⃣ Si falla → envía error global
 *
 * Compatible con:
 *
 * ✔ createUserSchema
 * ✔ createEmployeeSchema
 * ✔ futuros validators
 */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {
  Request,
  Response,
  NextFunction,
} from "express";

import {
  ZodSchema,
} from "zod";


/* ========================================================= */
/* 🧠 MIDDLEWARE VALIDATE                                    */
/* ========================================================= */

/**
 * Middleware reutilizable
 * para validación de datos
 *
 * Parámetro:
 *
 * schema:
 * Esquema Zod recibido
 *
 * Retorna:
 *
 * Middleware Express
 */
export const validate =
(
  schema: ZodSchema
) => {

  /**
   * Middleware interno
   */
  return (
    req: Request,

    _res: Response,

    next: NextFunction
  ) => {

    try {

      /**
       * =====================================
       * 🔍 Validar body
       * =====================================
       *
       * Zod:
       *
       * ✔ valida estructura
       * ✔ valida tipos
       * ✔ aplica reglas
       *
       * Si todo es correcto:
       *
       * req.body queda limpio
       */
      req.body =
        schema.parse(
          req.body
        );

      /**
       * Continuar flujo
       */
      next();

    } catch (error) {

      /**
       * =====================================
       * 🚨 Error de validación
       * =====================================
       *
       * El error será capturado por:
       *
       * errorHandler()
       */
      next(error);
    }
  };
};