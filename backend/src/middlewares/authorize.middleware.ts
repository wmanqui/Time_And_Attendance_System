/* ========================================================= */
/* 📄 ROLE MIDDLEWARE                                        */
/* ========================================================= */

/**
 * Middleware de autorización
 * basado en roles
 *
 * Responsabilidades:
 *
 * ✔ Validar usuario autenticado
 * ✔ Restringir acceso por rol
 * ✔ Bloquear accesos no autorizados
 * ✔ Permitir rutas protegidas
 *
 * Ejemplos:
 *
 * Solo ADMIN:
 *
 * authorizeRoles([
 *   "admin"
 * ])
 *
 * ADMIN + RRHH:
 *
 * authorizeRoles([
 *   "admin",
 *   "rrhh"
 * ])
 *
 * ADMIN + SUPERVISOR:
 *
 * authorizeRoles([
 *   "admin",
 *   "supervisor"
 * ])
 *
 * Flujo:
 *
 * 1️⃣ Obtener usuario desde JWT
 * 2️⃣ Verificar autenticación
 * 3️⃣ Validar rol permitido
 * 4️⃣ Autorizar acceso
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


/* ========================================================= */
/* 🔐 AUTORIZACIÓN POR ROLES                                */
/* ========================================================= */

export const authorizeRoles = (

  allowedRoles: string[]

) => {

  /**
   * Middleware interno
   */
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
     * Inyectado desde:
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
          "Usuario no autenticado",
      });
    }



    /**
     * =====================================
     * 🚫 Rol inválido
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
          "No tienes permisos para acceder",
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