/* ========================================================= */
/* 📄 ARCHIVO: rrhh.service.ts                               */
/* ========================================================= */

/**
 * ==========================================================
 * 🏢 SERVICIO RRHH
 * ==========================================================
 *
 * Este servicio genera el resumen diario utilizado por el
 * panel administrativo de Recursos Humanos.
 *
 * Permite obtener métricas automáticas relacionadas con:
 *
 * ✔ Empleados presentes
 * ✔ Llegadas tarde
 * ✔ Salidas anticipadas
 * ✔ Horas extra
 * ✔ Cierres automáticos
 * ✔ Ausencias
 *
 * Fuente de datos:
 *
 * - Attendance
 * - Absence
 *
 * Funciones disponibles:
 *
 * • getDailySummary()
 *   Obtiene el estado completo del día actual.
 *
 * ==========================================================
 */

import prisma from "../config/prisma";


/* ========================================================= */
/* 📊 RESUMEN DIARIO RRHH                                    */
/* ========================================================= */

/**
 * Obtiene estadísticas completas del día actual.
 *
 * Devuelve:
 *
 * ✔ Presentes
 * ✔ Tardanzas
 * ✔ Salidas anticipadas
 * ✔ Horas extra
 * ✔ Cierres automáticos
 * ✔ Ausencias
 */
export const getDailySummary =
async () => {

  /* ======================================================= */
  /* 📅 INICIO DEL DÍA                                       */
  /* ======================================================= */

  /**
   * Fecha actual
   */
  const today =
    new Date();

  /**
   * Reiniciar hora
   *
   * Resultado:
   *
   * 00:00:00.000
   */
  today.setHours(
    0,
    0,
    0,
    0
  );


  /* ======================================================= */
  /* 📅 FIN DEL DÍA                                          */
  /* ======================================================= */

  /**
   * Copia del día actual
   */
  const tomorrow =
    new Date(today);

  /**
   * Avanzar un día
   */
  tomorrow.setDate(
    tomorrow.getDate() + 1
  );


  /* ======================================================= */
  /* 👥 EMPLEADOS QUE VINIERON HOY                           */
  /* ======================================================= */

  /**
   * Empleados que registraron
   * ingreso durante el día.
   *
   * No importa si ya salieron.
   */
  const presentsToday =
    await prisma.attendance.count({

      where: {

        checkIn: {

          gte: today,

          lt: tomorrow,

        },

      },

    });


  /* ======================================================= */
  /* 🏭 EMPLEADOS ACTUALMENTE EN PLANTA                      */
  /* ======================================================= */

  /**
   * Empleados que:
   *
   * ✔ Hicieron checkIn
   * ✔ NO hicieron checkOut
   *
   * Representa:
   *
   * Personas actualmente trabajando
   */
  const employeesInside =
    await prisma.attendance.count({

      where: {

        checkIn: {

          gte: today,

          lt: tomorrow,

        },

        /**
         * Todavía no salieron
         */
        checkOut: null,

      },

    });


  /* ======================================================= */
  /* ⏰ LLEGADAS TARDE                                        */
  /* ======================================================= */

  /**
   * Registros marcados como tardanza
   */
  const lates =
    await prisma.attendance.count({

      where: {

        isLate: true,

        checkIn: {

          gte: today,

          lt: tomorrow,

        },

      },

    });


  /* ======================================================= */
  /* 🚪 SALIDAS ANTICIPADAS                                  */
  /* ======================================================= */

  /**
   * Registros con salida antes
   * del horario establecido
   */
  const earlyExit =
    await prisma.attendance.count({

      where: {

        isEarlyExit: true,

        checkIn: {

          gte: today,

          lt: tomorrow,

        },

      },

    });


  /* ======================================================= */
  /* ⏱ HORAS EXTRA                                           */
  /* ======================================================= */

  /**
   * Registros que superaron
   * el horario normal
   */
  const extraTime =
    await prisma.attendance.count({

      where: {

        hasExtraTime: true,

        checkIn: {

          gte: today,

          lt: tomorrow,

        },

      },

    });


  /* ======================================================= */
  /* 🔒 CIERRE AUTOMÁTICO                                    */
  /* ======================================================= */

  /**
   * Registros cerrados automáticamente
   * por el sistema
   */
  const autoClosed =
    await prisma.attendance.count({

      where: {

        dailyStatus:
          "AUTO_CLOSED",

        checkIn: {

          gte: today,

          lt: tomorrow,

        },

      },

    });


  /* ======================================================= */
  /* ❌ AUSENCIAS                                             */
  /* ======================================================= */

  /**
   * Empleados marcados
   * como ausentes
   */
  const absences =
    await prisma.absence.count({

      where: {

        date: {

          gte: today,

          lt: tomorrow,

        },

      },

    });


  /* ======================================================= */
  /* 📦 RESPUESTA FINAL                                      */
  /* ======================================================= */

return {

  /**
   * Fecha analizada
   */
  date:
    today,

  /**
   * Vinieron hoy
   */
  presentsToday,

  /**
   * Actualmente dentro
   */
  employeesInside,

  /**
   * Llegadas tarde
   */
  lates,

  /**
   * Salidas anticipadas
   */
  earlyExit,

  /**
   * Horas extra
   */
  extraTime,

  /**
   * Cierres automáticos
   */
  autoClosed,

  /**
   * Ausencias
   */
  absences,

};

};