/* ========================================================= */
/* 📄 ARCHIVO: auth.controller.ts                            */
/* ========================================================= */
/**
 * Controlador de autenticación
 *
 * Este módulo administra el proceso
 * de inicio de sesión del sistema.
 *
 * Responsabilidades:
 *
 * ✔ Validar credenciales
 *
 * ✔ Ejecutar login
 *
 * ✔ Generar sesión
 *
 * ✔ Obtener JWT
 *
 * ✔ Entregar información usuario
 *
 *
 * Flujo:
 *
 * Frontend Login
 *         │
 *         ▼
 * auth.controller
 *         │
 *         ▼
 * auth.service
 *         │
 *         ▼
 * User
 *         │
 *         ▼
 * JWT
 *
 *
 * Información obtenida:
 *
 * id usuario
 *
 * nombre empleado
 *
 * email
 *
 * rol
 *
 * token acceso
 *
 *
 * Roles actuales:
 *
 * employee
 *
 * supervisor
 *
 * rrhh
 *
 * admin
 *
 *
 * Endpoint:
 *
 * POST /auth/login
 *
 *
 * Futuras ampliaciones:
 *
 * refreshToken()
 *
 * logout()
 *
 * resetPassword()
 *
 * verifySession()
 *
 * changePassword()
 *
 * twoFactorAuth()
 */
/* ========================================================= */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {

  Request,

  Response,

  NextFunction,

}
from "express";


/**
 * 🔐 Servicios autenticación
 */
import * as authService
from "../services/auth.service";


/**
 * 📤 Respuestas API
 */
import {

  successResponse

}
from "../utils/apiResponse";


/* ========================================================= */
/* 🔐 LOGIN                                                  */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /auth/login
 *
 *
 * Función:
 *
 * Iniciar sesión
 *
 *
 * Datos recibidos:
 *
 * email
 *
 * password
 *
 *
 * Flujo:
 *
 * 1️⃣ Leer credenciales
 *
 * 2️⃣ Buscar usuario
 *
 * 3️⃣ Verificar contraseña
 *
 * 4️⃣ Generar JWT
 *
 * 5️⃣ Obtener datos empleado
 *
 * 6️⃣ Enviar respuesta
 *
 *
 * Respuesta:
 *
 * user
 *
 * token
 *
 *
 * Ejemplo:
 *
 * {
 *   email:
 *   "admin@mail.com"
 *
 *   password:
 *   "123456"
 * }
 */
export const login =
async (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /* ============================== */
    /* 📥 BODY                        */
    /* ============================== */

    const {

      email,

      password,

    } = req.body;


    /* ============================== */
    /* 🔐 LOGIN SERVICE               */
    /* ============================== */

    const result =
      await authService.loginUser(

        email,

        password

      );


    /* ============================== */
    /* ✅ RESPONSE                    */
    /* ============================== */

    return successResponse(

      res,

      result

    );

  }

  catch (error) {

    /* ============================== */
    /* 🚨 ERROR GLOBAL                */
    /* ============================== */

    next(error);

  }

};


/* ========================================================= */
/* 🔚 FIN CONTROLADOR AUTH                                   */
/* ========================================================= */