import { Request, Response, NextFunction } from "express";

/**
 * 🔒 Middleware de roles
 * Recibe los roles permitidos
 */
export const authorizeRoles = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "No autenticado",
      });
    }

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: "No tenés permisos para acceder",
      });
    }

    next();
  };
};