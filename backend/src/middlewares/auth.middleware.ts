/* ========================================================= */
/* 📄 AUTH MIDDLEWARE                                        */
/* ========================================================= */

/**
 * Middleware global
 * de autenticación JWT
 *
 * Responsabilidades:
 *
 * ✔ Obtener token Bearer
 * ✔ Verificar JWT
 * ✔ Decodificar usuario
 * ✔ Inyectar usuario en Request
 * ✔ Bloquear accesos inválidos
 *
 * Flujo:
 *
 * Cliente
 *
 * Authorization:
 *
 * Bearer TOKEN
 *
 * ↓
 *
 * authMiddleware()
 *
 * ↓
 *
 * jwt.verify()
 *
 * ↓
 *
 * req.user
 *
 * ↓
 *
 * Controllers
 *
 * Ejemplo:
 *
 * Authorization:
 *
 * Bearer eyJhb...
 *
 * Usuario obtenido:
 *
 * {
 *   id:1,
 *   email:"test@mail.com",
 *   role:"admin"
 * }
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

import jwt
from "jsonwebtoken";


/* ========================================================= */
/* 🔒 AUTENTICACIÓN JWT                                      */
/* ========================================================= */

export const authMiddleware = (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /**
     * =====================================
     * 📥 Leer Authorization
     * =====================================
     */
    const authHeader =
      req.headers.authorization;



    /**
     * =====================================
     * ❌ Header inexistente
     * =====================================
     */
    if (!authHeader) {

      return res.status(401).json({

        success: false,

        message:
          "No autorizado (sin token)",
      });
    }



    /**
     * =====================================
     * ✂ Extraer TOKEN
     * =====================================
     *
     * Formato esperado:
     *
     * Bearer TOKEN
     */
    const token =
      authHeader.split(
        " "
      )[1];



    /**
     * =====================================
     * 🔍 Verificar JWT
     * =====================================
     */
    const decoded =
      jwt.verify(

        token,

        process.env.JWT_SECRET as string

      );



    /**
     * =====================================
     * 👤 Guardar usuario
     * =====================================
     *
     * Temporal:
     *
     * Futuro:
     *
     * req.user
     */
    (req as any).user =
      decoded;



    /**
     * =====================================
     * ✅ Continuar flujo
     * =====================================
     */
    next();

  }

  catch (error) {

    /**
     * =====================================
     * ❌ JWT inválido
     * =====================================
     *
     * Casos:
     *
     * ✔ expirado
     * ✔ corrupto
     * ✔ inexistente
     */
    return res.status(401).json({

      success: false,

      message:
        "Token inválido o expirado",
    });

  }

};