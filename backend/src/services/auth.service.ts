import prisma from "../config/prisma";

import bcrypt from "bcrypt";

import jwt from "jsonwebtoken";


/* ========================================================= */
/* 🔐 SERVICIO DE AUTENTICACIÓN                             */
/* ========================================================= */

/**
 * Este servicio administra el proceso
 * de autenticación del sistema.
 *
 * Responsabilidades:
 *
 * ✔ Buscar usuario en base de datos
 * ✔ Validar contraseña cifrada
 * ✔ Obtener datos del empleado asociado
 * ✔ Generar token JWT
 * ✔ Devolver información limpia al frontend
 *
 * Flujo:
 *
 * Usuario ingresa:
 *
 * email
 * password
 *
 * ↓
 *
 * Buscar User
 *
 * ↓
 *
 * Verificar contraseña
 *
 * ↓
 *
 * Generar JWT
 *
 * ↓
 *
 * Retornar sesión
 *
 *
 * Funciones disponibles:
 *
 * - loginUser()
 *   Realiza autenticación completa
 *
 */


/* ========================================================= */
/* 🔐 LOGIN USUARIO                                          */
/* ========================================================= */

/**
 * Autenticar usuario
 *
 * Parámetros:
 *
 * email:
 * correo del usuario
 *
 * password:
 * contraseña ingresada
 *
 * Retorna:
 *
 * {
 *   user,
 *   token
 * }
 */
export const loginUser = async (

  email:string,

  password:string

)=>{


  /* ======================================================= */
  /* 🔍 BUSCAR USUARIO                                       */
  /* ======================================================= */

  /**
   * Buscar usuario junto con:
   *
   * user
   *   └ employee
   */
  const user =
    await prisma.user.findUnique({

      where: {

        email,

      },

      include: {

        employee:true,

      },

    });


  /* ======================================================= */
  /* ❌ VALIDAR EXISTENCIA                                   */
  /* ======================================================= */

  /**
   * Usuario inexistente
   */
  if(!user){

    throw new Error(

      "Usuario no encontrado"

    );

  }


  /* ======================================================= */
  /* 🔐 VALIDAR PASSWORD                                     */
  /* ======================================================= */

  /**
   * Comparar contraseña
   * ingresada contra hash
   */
  const isValid =
    await bcrypt.compare(

      password,

      user.password

    );


  /**
   * Password inválida
   */
  if(!isValid){

    throw new Error(

      "Password incorrecto"

    );

  }


  /* ======================================================= */
  /* 🎟 GENERAR TOKEN JWT                                    */
  /* ======================================================= */

  /**
   * El token almacena:
   *
   * id
   * email
   * role
   */
  const token =
    jwt.sign(

      {

        id:user.id,

        email:user.email,

        role:user.role,

      },

      process.env
        .JWT_SECRET as string,

      {

        expiresIn:"1h",

      }

    );


  /* ======================================================= */
  /* 🧼 RESPUESTA LIMPIA                                     */
  /* ======================================================= */

  /**
   * Nunca devolver:
   *
   * password
   *
   * El nombre ahora proviene
   * del modelo Employee
   */
  return {

    user:{

      /**
       * 🆔 Usuario
       */
      id:user.id,


      /**
       * 👤 Nombre empleado
       */
      name:

        user.employee?.name

        ||

        null,


      /**
       * 📧 Email login
       */
      email:user.email,


      /**
       * 🛡 Rol sistema
       */
      role:user.role,

    },


    /**
     * 🎟 Token sesión
     */
    token,

  };

};