/* ========================================================= */
/* 👤 USERS SERVICE */
/* ========================================================= */

/**
 * Servicio de gestión de usuarios técnicos.
 *
 * Responsabilidades:
 *
 * ✔ Crear usuarios administrativos o técnicos
 * ✔ Encriptar contraseñas
 * ✔ Obtener listado de usuarios
 * ✔ Incluir relación con empleados
 * ✔ Evitar exposición de passwords
 *
 * IMPORTANTE:
 *
 * Este archivo NO crea empleados.
 *
 * Los empleados reales deben generarse desde:
 *
 * POST /employees
 *
 * ya que allí se crean:
 *
 * User + Employee + relación entre ambos
 */



/* ========================================================= */
/* 📦 IMPORTS */
/* ========================================================= */

/**
 * Prisma ORM
 *
 * Utilizado para:
 * ✔ Acceso a base de datos
 * ✔ Consultas
 * ✔ Inserciones
 * ✔ Relaciones
 */
import prisma from "../config/prisma";

/**
 * Bcrypt
 *
 * Utilizado para:
 * ✔ Hash de contraseñas
 * ✔ Seguridad de credenciales
 */
import bcrypt from "bcrypt";




/* ========================================================= */
/* 👤 CREAR USUARIO */
/* ========================================================= */

/**
 * Crear usuario técnico
 *
 * Uso recomendado:
 *
 * - Administradores
 * - Usuarios internos
 * - Testing
 * - Desarrollo
 *
 * Parámetros:
 *
 * email:
 * Correo del usuario
 *
 * password:
 * Contraseña sin hash
 *
 * role:
 * Rol del sistema
 *
 * Valor por defecto:
 *
 * "user"
 */
export const createUser = async (

  email: string,

  password: string,

  role: string = "user"

) => {

  /* ======================================================= */
  /* 🔐 HASH PASSWORD */
  /* ======================================================= */

  /**
   * Generar contraseña segura
   *
   * Salt rounds:
   * 10
   */
  const hashedPassword =
    await bcrypt.hash(

      password,

      10

    );


  /* ======================================================= */
  /* 💾 CREAR USUARIO */
  /* ======================================================= */

  const user =
    await prisma.user.create({

      data: {

        email,

        password:
          hashedPassword,

        role,

      },

    });


  /* ======================================================= */
  /* 🛡 ELIMINAR PASSWORD */
  /* ======================================================= */

  /**
   * Nunca devolver password
   * al frontend
   */
  const {

    password: _,

    ...userWithoutPassword

  } = user;


  /* ======================================================= */
  /* ✅ RESPONSE */
  /* ======================================================= */

  return userWithoutPassword;

};


/* ========================================================= */
/* 📄 OBTENER USUARIOS */
/* ========================================================= */

/**
 * Obtener listado completo
 * de usuarios.
 *
 * Incluye:
 *
 * ✔ Datos login
 * ✔ Relación employee
 *
 * Excluye:
 *
 * ✖ Password
 */
export const getUsers = async () => {

  /* ======================================================= */
  /* 🔎 CONSULTAR USUARIOS */
  /* ======================================================= */

  const users =
    await prisma.user.findMany({

      include: {

        /**
         * Relación con empleado
         */
        employee: true,

      },

    });


  /* ======================================================= */
  /* 🛡 OCULTAR PASSWORDS */
  /* ======================================================= */

  return users.map(

    (

      {

        password,

        ...user

      }

    ) => user

  );

};