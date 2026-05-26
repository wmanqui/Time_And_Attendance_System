import {
  Request,
  Response,
  NextFunction,
} from "express";

/**
 * 🔐 Middleware de autorización por roles
 *
 * Permite restringir rutas
 * según el role del usuario.
 *
 * Ejemplo:
 *
 * authorizeRoles(["admin"])
 *
 * authorizeRoles(["admin", "rrhh"])
 */
export const authorizeRoles = (
  allowedRoles: string[]
) => {

  /**
   * Middleware real
   */
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    /**
     * 👤 Usuario autenticado
     *
     * Viene desde authMiddleware
     */
    const user =
      (req as any).user;

    /**
     * ❌ Seguridad extra
     */
    if (!user) {

      return res.status(401).json({

        success: false,

        message:
          "Usuario no autenticado",
      });
    }

    /**
     * ❌ Verificar permisos
     */
    if (
      !allowedRoles.includes(
        user.role
      )
    ) {

      return res.status(403).json({

        success: false,

        message:
          "No tienes permisos para acceder",
      });
    }

    /**
     * ✅ Permiso concedido
     */
    next();
  };
};