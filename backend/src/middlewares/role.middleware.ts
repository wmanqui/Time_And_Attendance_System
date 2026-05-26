/**
 * =========================================================
 * 🔐 ROLE MIDDLEWARE
 * =========================================================
 *
 * Middleware de autorización por roles.
 *
 * Responsabilidades:
 *
 * ✔ Verificar que exista usuario autenticado
 * ✔ Validar permisos según rol
 * ✔ Bloquear accesos no autorizados
 * ✔ Continuar flujo si el rol es válido
 *
 * Uso típico:
 *
 * router.get(
 *   "/users",
 *
 *   authMiddleware,
 *
 *   authorizeRoles(
 *     "admin",
 *     "rrhh"
 *   ),
 *
 *   controller
 * );
 *
 * Ejemplos:
 *
 * authorizeRoles("admin")
 *
 * authorizeRoles(
 *   "admin",
 *   "supervisor"
 * )
 *
 * Flujo:
 *
 * 1️⃣ Verificar usuario autenticado
 * 2️⃣ Obtener rol desde JWT
 * 3️⃣ Comparar con roles permitidos
 * 4️⃣ Autorizar o rechazar acceso
 */

import {
  Request,
  Response,
  NextFunction,
} from "express";

/**
 * =========================================================
 * 🛡 AUTHORIZATION BY ROLE
 * =========================================================
 *
 * Recibe:
 *
 * allowedRoles:
 * Lista de roles permitidos
 *
 * Retorna:
 *
 * Middleware Express
 */

export const authorizeRoles = (

  ...allowedRoles: string[]

) => {

  return (

    req: Request,

    res: Response,

    next: NextFunction

  ) => {

    /**
     * =====================================
     * 👤 Usuario autenticado
     * =====================================
     *
     * Inyectado previamente por:
     *
     * authMiddleware
     */
    const user =
      (req as any).user;

    /**
     * =====================================
     * ❌ Usuario inexistente
     * =====================================
     */
    if (!user) {

      return res.status(401).json({

        success: false,

        message:
          "No autenticado",
      });
    }

    /**
     * =====================================
     * 🚫 Rol no permitido
     * =====================================
     */
    if (

      !allowedRoles.includes(
        user.role
      )

    ) {

      return res.status(403).json({

        success: false,

        message:
          "No tenés permisos para acceder",
      });
    }

    /**
     * =====================================
     * ✅ Acceso permitido
     * =====================================
     */
    next();

  };

};