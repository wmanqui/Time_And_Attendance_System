/* ========================================================= */
/* 📄 ARCHIVO: users.validation.ts                           */
/* ========================================================= */
/**
 * Sistema de validaciones para creación de usuarios técnicos
 *
 * Este archivo define las reglas de validación utilizadas
 * antes de crear registros en la entidad User.
 *
 * Uso principal:
 *
 * ✔ Validar email
 * ✔ Validar contraseña
 * ✔ Permitir rol opcional
 * ✔ Evitar datos inválidos antes de llegar al servicio
 *
 * IMPORTANTE:
 *
 * Este esquema NO crea empleados.
 *
 * Los empleados reales deben utilizar:
 *
 * POST /employees
 *
 * donde se crean:
 *
 * - User (login)
 * - Employee (datos laborales)
 *
 * Librería utilizada:
 *
 * ZOD
 *
 * Permite:
 *
 * ✔ Validaciones tipadas
 * ✔ Mensajes personalizados
 * ✔ Integración con middleware validate()
 */
/* ========================================================= */

import { z } from "zod";


/* ========================================================= */
/* 👤 VALIDACIÓN CREAR USUARIO TÉCNICO                       */
/* ========================================================= */

/**
 * Esquema utilizado para:
 *
 * POST /users
 *
 * Campos:
 *
 * email
 * password
 * role (opcional)
 *
 * Ejemplo válido:
 *
 * {
 *   "email":"admin@test.com",
 *   "password":"123456",
 *   "role":"admin"
 * }
 */
export const createUserSchema = z.object({

  /* ======================================================= */
  /* 📧 EMAIL                                                */
  /* ======================================================= */

  /**
   * Verifica:
   *
   * ✔ formato válido
   * ✔ presencia del campo
   */
  email:

    z
      .string()

      .email(
        "Email inválido"
      ),


  /* ======================================================= */
  /* 🔐 PASSWORD                                             */
  /* ======================================================= */

  /**
   * Reglas:
   *
   * ✔ mínimo 6 caracteres
   */
  password:

    z
      .string()

      .min(
        6,

        "La contraseña debe tener al menos 6 caracteres"
      ),


  /* ======================================================= */
  /* 👑 ROLE                                                 */
  /* ======================================================= */

  /**
   * Campo opcional
   *
   * Ejemplos:
   *
   * admin
   * supervisor
   * rrhh
   * employee
   *
   * Si no llega:
   *
   * el backend asigna el valor por defecto
   */
  role:

    z
      .string()

      .optional(),

});