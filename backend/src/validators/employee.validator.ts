/**
 * =========================================================
 * 🧑 VALIDADOR CREAR EMPLEADO
 * =========================================================
 *
 * Archivo responsable de validar
 * la creación de empleados.
 *
 * Utiliza:
 *
 * ✔ Zod
 * ✔ Validación de tipos
 * ✔ Restricciones mínimas
 * ✔ Mensajes personalizados
 *
 * Objetivo:
 *
 * Evitar que lleguen datos inválidos
 * al controller o al service.
 *
 * Flujo:
 *
 * Frontend
 *      ↓
 * Request
 *      ↓
 * Middleware validate()
 *      ↓
 * createEmployeeSchema
 *      ↓
 * Controller
 *      ↓
 * Service
 *      ↓
 * Base de datos
 *
 * Datos validados:
 *
 * Employee:
 * ✔ name
 * ✔ dni
 * ✔ position
 *
 * User:
 * ✔ email
 * ✔ password
 *
 * Archivo:
 *
 * backend/src/validators/employee.validator.ts
 * =========================================================
 */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {
  z,
}
from "zod";


/* ========================================================= */
/* 🧑 CREAR EMPLEADO                                         */
/* ========================================================= */

/**
 * Validación para:
 *
 * POST /employees
 *
 * Incluye:
 *
 * ✔ Datos laborales
 * ✔ Usuario login
 */
export const createEmployeeSchema =

z.object({

  /* ======================================================= */
  /* 👤 DATOS EMPLEADO                                       */
  /* ======================================================= */

  /**
   * Nombre completo
   */
  name:

    z.string()

    .min(
      1,
      "El nombre es obligatorio"
    ),


  /**
   * Documento
   */
  dni:

    z.string()

    .min(
      6,
      "DNI inválido"
    ),


  /**
   * Cargo
   *
   * Ej:
   *
   * Técnico
   * Supervisor
   * Operador
   * RRHH
   */
  position:

    z.string()

    .min(
      1,
      "El puesto es obligatorio"
    ),


  /* ======================================================= */
  /* 🔐 DATOS LOGIN                                          */
  /* ======================================================= */

  /**
   * Email acceso
   */
  email:

    z.string()

    .email(
      "Email inválido"
    ),


  /**
   * Password acceso
   */
  password:

    z.string()

    .min(

      6,

      "La contraseña debe tener al menos 6 caracteres"

    ),

});