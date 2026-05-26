/* ========================================================= */
/* 📄 ATTENDANCE SERVICE                                     */
/* ========================================================= */

/**
 * Servicio principal de asistencia y control horario
 *
 * Responsabilidades:
 *
 * ✔ Registrar ingreso (Check-In)
 * ✔ Registrar salida (Check-Out)
 * ✔ Detectar tardanzas
 * ✔ Detectar salidas anticipadas
 * ✔ Calcular minutos trabajados
 * ✔ Detectar horas extra
 * ✔ Actualizar estado diario
 * ✔ Consultar historial de asistencias
 * ✔ Verificar jornadas abiertas
 *
 * Funciones incluidas:
 *
 * ┌──────────────────────────────────────────────┐
 * │ checkIn()                                   │
 * │ -> registra ingreso del empleado            │
 * │ -> evita doble fichaje                      │
 * │ -> calcula tardanza                         │
 * ├──────────────────────────────────────────────┤
 * │ checkOut()                                  │
 * │ -> registra salida                          │
 * │ -> calcula tiempo trabajado                 │
 * │ -> detecta salida anticipada                │
 * │ -> detecta horas extra                      │
 * │ -> actualiza estado diario                  │
 * ├──────────────────────────────────────────────┤
 * │ getUserAttendances()                        │
 * │ -> historial completo del usuario           │
 * ├──────────────────────────────────────────────┤
 * │ getOpenAttendance()                         │
 * │ -> obtiene jornada actualmente abierta      │
 * └──────────────────────────────────────────────┘
 *
 * Entidades utilizadas:
 *
 * ✔ Attendance
 * ✔ Employee
 * ✔ Shift
 * ✔ User
 *
 * Base de datos:
 *
 * Prisma ORM
 */


import prisma from "../config/prisma";

/**
 * =========================================================
 * 🟢 CHECK IN
 * =========================================================
 *
 * Flujo completo:
 *
 * 1️⃣ Buscar asistencia abierta
 * 2️⃣ Obtener empleado y turno
 * 3️⃣ Calcular tolerancia
 * 4️⃣ Detectar tardanza
 * 5️⃣ Crear asistencia
 */

export const checkIn = async (
  userId: number
) => {

  /**
   * ==================================================
   * 🔍 Buscar attendance activa
   * ==================================================
   */
  const activeAttendance =
    await prisma.attendance.findFirst({

      where: {
        userId,
        checkOut: null,
      },
    });

  /**
   * ❌ Evitar doble ingreso
   */
  if (activeAttendance) {

    throw new Error(
      "Ya tienes un check-in activo"
    );
  }

  /**
   * ==================================================
   * 👤 Obtener empleado y turno
   * ==================================================
   */
  const employee =
    await prisma.employee.findUnique({

      where: {
        userId,
      },
      include: {
        shift: true,
      },
    });

  /**
   * Valores iniciales
   */
  let isLate = false;

  let lateMinutes = 0;

  /**
   * ==================================================
   * ⏰ Calcular tardanza
   * ==================================================
   */
  if (
    employee &&
    employee.shift
  ) {

    const now =
      new Date();

    /**
     * Hora entrada esperada
     */
    const [
      hour,
      minute,
    ] =
      employee.shift.startTime
      .split(":")
      .map(Number);

    const expectedEntry =
      new Date();

    expectedEntry.setHours(
      hour,
      minute,
      0,
      0
    );

    /**
     * Aplicar tolerancia
     */
    expectedEntry.setMinutes(

      expectedEntry.getMinutes()

      +

      employee.shift
      .lateToleranceMinutes
    );

    /**
     * Diferencia real
     */
    const diff =

      now.getTime()

      -

      expectedEntry.getTime();

    /**
     * Llegó tarde
     */
    if (diff > 0) {

      isLate = true;

      lateMinutes =
        Math.floor(
          diff
          /
          1000
          /
          60
        );
    }
  }

  /**
   * ==================================================
   * 💾 Crear attendance
   * ==================================================
   */
  return await prisma.attendance.create({

    data: {
      userId,
      isLate,
      lateMinutes,
    },
  });
};



/**
 * =========================================================
 * 🔴 CHECK OUT
 * =========================================================
 *
 * Flujo completo:
 *
 * 1️⃣ Buscar jornada abierta
 * 2️⃣ Calcular tiempo trabajado
 * 3️⃣ Obtener turno asignado
 * 4️⃣ Verificar salida anticipada
 * 5️⃣ Verificar horas extra
 * 6️⃣ Determinar estado diario
 * 7️⃣ Actualizar asistencia
 */

export const checkOut = async (
  userId: number
) => {

  /**
   * ==================================================
   * 🔍 Buscar attendance abierta
   * ==================================================
   */
  const activeAttendance =
    await prisma.attendance.findFirst({

      where: {
        userId,
        checkOut: null,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

  /**
   * ❌ No existe ingreso
   */
  if (!activeAttendance) {

    throw new Error(
      "No tienes un check-in activo"
    );
  }

  /**
   * ==================================================
   * ⏱ Tiempo trabajado
   * ==================================================
   */
  const now =
    new Date();

  const workedMs =

    now.getTime()

    -

    activeAttendance
      .checkIn
      .getTime();

  const workedMinutes =
    Math.floor(

      workedMs

      /

      1000

      /

      60
    );

  /**
   * ==================================================
   * 👤 Obtener empleado y turno
   * ==================================================
   */
  const employee =
    await prisma.employee.findUnique({

      where: {
        userId,
      },

      include: {
        shift: true,
      },
    });

  /**
   * Valores iniciales
   */
  let isEarlyExit = false;

  let earlyExitMinutes = 0;

  let completedShift = true;

  let extraMinutes = 0;

  let hasExtraTime = false;

  let dailyStatus =
    activeAttendance.isLate
      ? "LATE"
      : "PRESENT";

  /**
   * ==================================================
   * 🚪 Verificar salida anticipada
   * ==================================================
   */
  if (
    employee &&
    employee.shift
  ) {

    /**
     * Hora esperada salida
     */
    const [
      endHour,
      endMinute,
    ] =
      employee.shift.endTime
      .split(":")
      .map(Number);

    const expectedExit =
      new Date(
        activeAttendance.checkIn
      );

    expectedExit.setHours(
      endHour,
      endMinute,
      0,
      0
    );

    /**
     * Salida mínima permitida
     */
    const minimumExit =
      new Date(
        expectedExit
      );

    minimumExit.setMinutes(

      minimumExit.getMinutes()

      -

      employee.shift
      .earlyExitToleranceMinutes
    );

    /**
     * ==================================================
     * 🚪 Salió antes
     * ==================================================
     */
    if (

      now.getTime()

      <

      minimumExit.getTime()

    ) {

      isEarlyExit = true;

      completedShift = false;

      dailyStatus =
        "EARLY_EXIT";

      const diffMs =

        minimumExit.getTime()

        -

        now.getTime();

      earlyExitMinutes =
        Math.floor(

          diffMs

          /

          1000

          /

          60
        );
    }

    /**
     * ==================================================
     * ⏫ Horas extra
     * ==================================================
     */
    const extraMs =

      now.getTime()

      -

      expectedExit.getTime();

    /**
     * Solo si salió después
     */
    if (
      extraMs > 0
    ) {

      extraMinutes =
        Math.floor(

          extraMs

          /

          1000

          /

          60
        );

      hasExtraTime = true;

      dailyStatus =
        "EXTRA_TIME";
    }
  }

  /**
   * ==================================================
   * 💾 Actualizar attendance
   * ==================================================
   */
  return await prisma.attendance.update({

    where: {
      id:
      activeAttendance.id,
    },

    data: {

      /**
       * Horarios
       */
      checkOut: now,

      workedMinutes,

      /**
       * Tardanza
       */
      dailyStatus,

      /**
       * Salida anticipada
       */
      isEarlyExit,

      earlyExitMinutes,

      completedShift,

      /**
       * Horas extra
       */
      extraMinutes,

      hasExtraTime,
    },
  });
};



/* ========================================================= */
/* 📊 HISTORIAL USUARIO */
/* ========================================================= */

/**
 * Devuelve todas las attendances
 * del usuario ordenadas por fecha
 */


export const getUserAttendances =
async (
  userId: number
) => {

  return await prisma.attendance.findMany({

    where: {
      userId,
    },

    orderBy: {
      checkIn: "desc",
    },
  });
};



/**
 * =========================================================
 * 🟢 ASISTENCIA ABIERTA
 * =========================================================
 *
 * Utilizado para:
 *
 * ✔ Validar check-in
 * ✔ Mostrar estado actual
 * ✔ Evitar doble fichaje
 *
 * Retorna:
 *
 * Attendance abierta
 * o null
 */

export const getOpenAttendance =
async (
  userId: number
) => {

  return await prisma.attendance.findFirst({

    where: {

      userId,

      checkOut: null,
    },

    orderBy: {
      checkIn: "desc",
    },
  });
};




/* ========================================================= */
/* 📋 TODAS LAS ASISTENCIAS                                  */
/* ========================================================= */

/**
 * =========================================================
 * 📋 OBTENER TODAS LAS ASISTENCIAS
 * =========================================================
 *
 * Uso:
 *
 * ✔ Panel RRHH
 * ✔ Administración
 * ✔ Auditorías
 * ✔ Exportaciones
 * ✔ Reportes generales
 *
 * Incluye:
 *
 * 👤 Usuario
 * 🧑 Employee
 * 🕒 Attendance
 *
 * Orden:
 *
 * Más recientes primero
 */

export const getAllAttendances =
async () => {

  return await prisma.attendance.findMany({

    /**
     * Relaciones
     */
    include: {

      /**
       * Usuario login
       */
      user: {

        include: {

          /**
           * Datos laborales
           */
          employee: true,
        },
      },
    },

    /**
     * Orden descendente
     */
    orderBy: {

      checkIn: "desc",
    },

  });

};