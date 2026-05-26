/* ========================================================= */
/* 🗓 SERVICIO DE TURNOS */
/* ========================================================= */

/**
 * Este módulo administra toda la lógica relacionada
 * con turnos laborales del sistema.
 *
 * Funciones disponibles:
 *
 * ✔ createShift()
 *    Crea un nuevo turno
 *
 * ✔ getShifts()
 *    Obtiene todos los turnos registrados
 *    incluyendo empleados asociados
 *
 * Utilizado por:
 *
 * - Panel RRHH
 * - Asignación de turnos
 * - Control de asistencias
 * - Cálculo de llegadas tarde
 * - Salidas anticipadas
 */



/* ========================================================= */
/* 📦 IMPORTS */
/* ========================================================= */

/**
 * Prisma ORM
 *
 * Utilizado para:
 *
 * ✔ Acceso a base de datos
 * ✔ Crear registros
 * ✔ Consultar información
 * ✔ Gestionar relaciones
 *
 * Modelos utilizados:
 *
 * - Shift
 * - Employee
 */

import prisma
from "../config/prisma";




/* ========================================================= */
/* 🗓 CREAR TURNO */
/* ========================================================= */

/**
 * Crear nuevo turno
 *
 * Datos requeridos:
 *
 * - name
 * - startTime
 * - endTime
 * - lateToleranceMinutes
 * - earlyExitToleranceMinutes
 *
 * Ejemplo:
 *
 * Nombre:
 * Mañana
 *
 * Entrada:
 * 08:00
 *
 * Salida:
 * 17:00
 *
 * Tolerancia llegada:
 * 10 min
 *
 * Salida anticipada:
 * 5 min
 */

export const createShift =
async (

  name:string,

  startTime:string,

  endTime:string,

  lateToleranceMinutes:number,

  earlyExitToleranceMinutes:number

)=>{

  /**
   * 💾 Crear turno
   */
  return await prisma.shift.create({

    data:{

      /**
       * 🏷 Nombre turno
       */
      name,

      /**
       * 🕒 Hora entrada
       */
      startTime,

      /**
       * 🕒 Hora salida
       */
      endTime,

      /**
       * ⏰ Tolerancia tardanza
       */
      lateToleranceMinutes,

      /**
       * 🚪 Salida anticipada permitida
       */
      earlyExitToleranceMinutes,

    },

  });

};


/* ========================================================= */
/* 📄 OBTENER TURNOS */
/* ========================================================= */

/**
 * Obtener todos los turnos
 *
 * Incluye:
 *
 * ✔ Datos del turno
 * ✔ Empleados asociados
 *
 * Orden:
 *
 * Más reciente primero
 */

export const getShifts =
async ()=>{

  return await prisma.shift.findMany({

    /**
     * 🔗 Relaciones
     */
    include:{

      /**
       * 👥 Empleados asociados
       */
      employees:true,

    },

    /**
     * 📅 Orden descendente
     */
    orderBy:{

      id:"desc",

    },

  });

};