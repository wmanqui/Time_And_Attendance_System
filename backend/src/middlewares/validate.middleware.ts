import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

/**
 * Middleware reutilizable para validar datos con Zod
 */
export const validate = (schema: ZodSchema) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      // 🔍 Validar body
      req.body = schema.parse(req.body);

      next();
    } catch (error) {
      next(error); // 👉 lo captura el error handler global
    }
  };
};