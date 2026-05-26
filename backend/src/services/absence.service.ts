/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import prisma from "../config/prisma";

/* ========================================================= */
/* 🚫 SERVICIO DE GENERACIÓN AUTOMÁTICA DE AUSENCIAS         */
/* ========================================================= */

/**
 * Este módulo se encarga de generar ausencias automáticas
 * para empleados que no realizaron fichaje dentro del tiempo
 * permitido por su turno.
 *
 * Funcionalidades:
 *
 * ✔ Obtener empleados con usuario y turno
 * ✔ Ignorar empleados sin turno asignado
 * ✔ Verificar si existe attendance del día
 * ✔ Evitar duplicar ausencias
 * ✔ Calcular ventana máxima permitida
 * ✔ Generar ausencia automática
 *
 * Flujo operativo:
 *
 * Empleado
 *      │
 *      ▼
 * ¿Tiene turno?
 *      │
 *      ├── NO → Ignorar
 *      │
 *      ▼
 * ¿Hizo check-in hoy?
 *      │
 *      ├── SI → Ignorar
 *      │
 *      ▼
 * ¿Ya existe ausencia?
 *      │
 *      ├── SI → Ignorar
 *      │
 *      ▼
 * Calcular límite:
 *
 * hora entrada
 * + absenceAfterMinutes
 *
 *      ▼
 * Si supera límite:
 *
 * Crear ausencia automática
 *
 * Ejemplo:
 *
 * Turno:
 * Entrada → 08:00
 *
 * Tolerancia tardanza:
 * 10 min
 *
 * Ausencia automática:
 * 60 min
 *
 * Resultado:
 *
 * 08:10 → LATE
 *
 * 09:00 → ABSENT
 */


/* ========================================================= */
/* 🚫 GENERAR AUSENCIAS AUTOMÁTICAS                          */
/* ========================================================= */

/**
 * Genera ausencias automáticas para empleados
 * que no registraron ingreso dentro
 * del tiempo permitido.
 */
export const generateDailyAbsences =
async () => {

  /* ======================================================= */
  /* 📅 FECHA INICIO DEL DÍA                                 */
  /* ======================================================= */

  /**
   * Se utiliza para buscar:
   *
   * ✔ attendances
   * ✔ ausencias del día actual
   */
  const today =
    new Date();

  today.setHours(
    0,
    0,
    0,
    0
  );


  /* ======================================================= */
  /* 🕒 HORA ACTUAL                                          */
  /* ======================================================= */

  const now =
    new Date();


  /* ======================================================= */
  /* 👥 OBTENER EMPLEADOS                                    */
  /* ======================================================= */

  /**
   * Incluye:
   *
   * ✔ Usuario asociado
   * ✔ Turno asignado
   */
  const employees =
    await prisma.employee.findMany({

      include: {

        user: true,

        shift: true,

      },

    });


  /* ======================================================= */
  /* 🔄 RECORRER EMPLEADOS                                   */
  /* ======================================================= */

  for (
    const employee
    of employees
  ) {

    /* ===================================================== */
    /* 🚫 IGNORAR EMPLEADOS SIN TURNO                        */
    /* ===================================================== */

    if (
      !employee.shift
    ) {

      continue;

    }


    /* ===================================================== */
    /* 📥 BUSCAR CHECK-IN DEL DÍA                            */
    /* ===================================================== */

    const attendance =
      await prisma.attendance.findFirst({

        where: {

          userId:
            employee.userId,

          checkIn: {

            gte:
              today,

          },

        },

      });


    /**
     * Si ya fichó:
     *
     * NO generar ausencia
     */
    if (
      attendance
    ) {

      continue;

    }


    /* ===================================================== */
    /* 🔍 BUSCAR AUSENCIA EXISTENTE                          */
    /* ===================================================== */

    const existingAbsence =
      await prisma.absence.findFirst({

        where: {

          userId:
            employee.userId,

          date:
            today,

        },

      });


    /**
     * Evita duplicados
     */
    if (
      existingAbsence
    ) {

      continue;

    }


    /* ===================================================== */
    /* 🕒 CALCULAR HORA LÍMITE DE AUSENCIA                   */
    /* ===================================================== */

    /**
     * Extraer hora del turno
     *
     * Ej:
     *
     * "08:00"
     *
     * →
     *
     * hour = 8
     * minute = 0
     */
    const [

      hour,

      minute,

    ] =

      employee.shift
        .startTime

        .split(":")

        .map(Number);


    /**
     * Crear fecha base
     */
    const absenceLimit =
      new Date();

    absenceLimit.setHours(

      hour,

      minute,

      0,

      0

    );


    /**
     * Aplicar ventana de ausencia
     *
     * Ej:
     *
     * Entrada:
     * 08:00
     *
     * absenceAfter:
     * 60
     *
     * Resultado:
     *
     * 09:00
     */
    absenceLimit.setMinutes(

      absenceLimit.getMinutes()

      +

      employee.shift
        .absenceAfterMinutes

    );


    /* ===================================================== */
    /* ⏳ VERIFICAR SI SUPERÓ EL LÍMITE                      */
    /* ===================================================== */

    if (

      now.getTime()

      <

      absenceLimit.getTime()

    ) {

      continue;

    }


    /* ===================================================== */
    /* 🚫 CREAR AUSENCIA AUTOMÁTICA                          */
    /* ===================================================== */

    await prisma.absence.create({

      data: {

        userId:
          employee.userId,

        date:
          today,

        justified:
          false,

        reason:
          "Ausencia automática",

      },

    });

  }


  /* ======================================================= */
  /* ✅ RESULTADO                                            */
  /* ======================================================= */

  return {

    success: true,

  };

};