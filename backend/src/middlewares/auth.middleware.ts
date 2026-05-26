import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

/**
 * 🔒 Middleware de autenticación
 * Verifica si el usuario envía un token válido
 */
export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    /**
     * 📥 Obtener header Authorization
     */
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No autorizado (sin token)",
      });
    }

    /**
     * ✂ Separar "Bearer TOKEN"
     */
    const token = authHeader.split(" ")[1];

    /**
     * 🔍 Verificar token
     */
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    );

    /**
     * 🧠 Guardar usuario en request
     */
    (req as any).user = decoded;

    /**
     * ✔ Permitir continuar
     */
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token inválido o expirado",
    });
  }
};