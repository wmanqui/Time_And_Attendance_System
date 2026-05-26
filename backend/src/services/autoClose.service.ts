import prisma from "../config/prisma";

/* ========================================================= */
/* 🤖 SERVICIO DE CIERRE AUTOMÁTICO DE JORNADAS             */
/* ========================================================= */

/**
 * Este servicio realiza el cierre automático
 * de jornadas laborales abiertas.
 *
 * Objetivo:
 *
 * Evitar fichadas incompletas cuando el empleado:
 *
 * ✔ olvidó registrar salida
 * ✔ abandonó el sistema
 * ✔ finalizó jornada sin checkout
 *
 * Funcionamiento:
 *
 * 1. Busca asistencias abiertas
 *    (checkOut = null)
 *
 * 2. Obtiene el turno asociado
 *
 * 3. Calcula hora de cierre:
 *
 *    - Si tiene turno:
 *      usa shift.endTime
 *
 *    - Si NO tiene turno:
 *      usa hora actual
 *
 * 4. Calcula tiempo trabajado
 *
 * 5. Marca asistencia:
 *
 *    dailyStatus:
 *    AUTO_CLOSED
 *
 * 6. Finaliza jornada
 *
 * Funciones principales:
 *
 * - autoCloseAttendances()
 *   Ejecuta el proceso completo
 */


/* ========================================================= */
/* 🤖 CERRAR JORNADAS ABIERTAS                              */
/* ========================================================= */

export const autoCloseAttendances =
async () => {


  /* ======================================================= */
  /* 🔍 BUSCAR ASISTENCIAS ABIERTAS                          */
  /* ======================================================= */

  /**
   * Obtiene todas las jornadas
   * sin checkout registrado
   */
  const openAttendances =
    await prisma.attendance.findMany({

      where: {

        checkOut: null,

      },

      /**
       * Cargar relaciones:
       *
       * attendance
       *   └ user
       *       └ employee
       *           └ shift
       */
      include: {

        user: {

          include: {

            employee: {

              include: {

                shift: true,

              },

            },

          },

        },

      },

    });


  /* ======================================================= */
  /* 🔁 RECORRER JORNADAS ABIERTAS                           */
  /* ======================================================= */

  for (

    const attendance

    of openAttendances

  ) {


    /* ===================================================== */
    /* 🕒 FECHA DE CIERRE                                    */
    /* ===================================================== */

    /**
     * Por defecto:
     * usar hora actual
     */
    let closeDate =
      new Date();


    /* ===================================================== */
    /* 🗓 OBTENER TURNO                                      */
    /* ===================================================== */

    const shift =

      attendance
        .user
        .employee
        ?.shift;


    /* ===================================================== */
    /* 🕒 CALCULAR CIERRE SEGÚN TURNO                        */
    /* ===================================================== */

    /**
     * Si el empleado tiene turno:
     *
     * usar hora final
     */
    if (shift) {

      const [

        hour,

        minute,

      ] =

      shift
        .endTime

        .split(":")

        .map(Number);


      closeDate =
        new Date();

      closeDate.setHours(

        hour,

        minute,

        0,

        0

      );

    }


    /* ===================================================== */
    /* ⏱ CALCULAR MINUTOS TRABAJADOS                         */
    /* ===================================================== */

    const diff =

      closeDate.getTime()

      -

      attendance
        .checkIn
        .getTime();


    const workedMinutes =

      Math.floor(

        diff

        /

        1000

        /

        60

      );


    /* ===================================================== */
    /* 💾 ACTUALIZAR ASISTENCIA                              */
    /* ===================================================== */

    await prisma.attendance.update({

      where: {

        id:
          attendance.id,

      },

      data: {

        /**
         * Hora cierre
         */
        checkOut:
          closeDate,

        /**
         * Tiempo trabajado
         */
        workedMinutes,

        /**
         * Estado automático
         */
        dailyStatus:
          "AUTO_CLOSED",

        /**
         * Jornada incompleta
         */
        completedShift:
          false,

      },

    });

  }


  /* ======================================================= */
  /* ✅ RESPUESTA                                            */
  /* ======================================================= */

  return {

    /**
     * Proceso finalizado
     */
    success: true,

    /**
     * Cantidad cerrada
     */
    closed:

      openAttendances.length,

  };

};