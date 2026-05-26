/**
 * error.middleware.ts
 * Middleware global de manejo de errores
 *
 * 👉 Este archivo captura TODOS los errores del sistema:
 * - Validaciones (Zod)
 * - Errores de base de datos (Prisma)
 * - Errores inesperados
 *
 * 👉 Se ejecuta automáticamente cuando usamos:
 * next(error)
 */


import { Request, Response, NextFunction } from "express";
import { ZodError, ZodIssue } from "zod";


/**
 * 🧠 Middleware de manejo de errores
 *
 * ⚠️ IMPORTANTE:
 * Express reconoce este middleware como "de errores"
 * porque tiene 4 parámetros (error, req, res, next)
 */
export const errorHandler = (
  error: any,           // ❌ Error que viene desde cualquier parte del sistema
  _req: Request,        // 📥 Request (no se usa acá, por eso "_")
  res: Response,        // 📤 Response para enviar al cliente
  _next: NextFunction   // ⛓️ Next (no se usa, pero es obligatorio)
) => {
  /**
   * 🔥 Log en consola para debugging
   */
  console.error("🔥 Error capturado:", error);

  /**
   * 🧠 1. ERROR DE VALIDACIÓN (ZOD)
   *
   * 👉 Ocurre cuando los datos del cliente son inválidos
   * Ejemplo:
   * - name vacío
   * - email mal formado
   */
  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Error de validación",

      /**
       * 📋 Transformamos los errores para que sean claros
       */
      errors: error.issues.map((err: ZodIssue) => ({
        field: err.path[0],      // campo que falló
        message: err.message,    // mensaje personalizado
      })),
    });
  }

  /**
   * 🧠 2. ERROR DE BASE DE DATOS (PRISMA)
   *
   * 👉 Código P2002 = violación de campo único (UNIQUE)
   * Ejemplo:
   * - email duplicado
   */
  if (error.code === "P2002") {
    return res.status(400).json({
      success: false,
      message: "El email ya está registrado",
    });
  }

  /**
   * 🧠 3. ERROR GENÉRICO
   *
   * 👉 Cualquier error no contemplado cae acá
   * 👉 NO exponemos detalles internos por seguridad
   */
  return res.status(500).json({
    success: false,
    message: "Error interno del servidor",
  });
};