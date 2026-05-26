/**
 * =========================================================
 * 📄 attendance.controller.ts
 * =========================================================
 *
 * CONTROLADOR DE ASISTENCIAS Y FICHAJE
 *
 * Este archivo administra las operaciones HTTP relacionadas
 * con el sistema de fichaje laboral.
 *
 * Funcionalidades:
 *
 * 🟢 Registro de entrada (Check-In)
 * 🔴 Registro de salida (Check-Out)
 * 📊 Historial personal del usuario
 * 📊 Historial por empleado
 * 🟢 Consulta de jornada abierta
 * 📋 Consulta completa para RRHH / Admin
 *
 * Flujo general:
 *
 * Frontend
 *    ↓
 * Routes
 *    ↓
 * Controller (este archivo)
 *    ↓
 * Services
 *    ↓
 * Prisma
 *    ↓
 * PostgreSQL
 *
 * =========================================================
 */

import {
  Request,
  Response,
  NextFunction,
} from "express";

import * as attendanceService
from "../services/attendance.service";


/* ========================================================= */
/* 🟢 CHECK-IN                                                */
/* ========================================================= */

/**
 * Registrar ingreso del usuario
 *
 * Flujo:
 *
 * 1️⃣ Obtener usuario autenticado
 * 2️⃣ Ejecutar lógica de negocio
 * 3️⃣ Registrar attendance
 * 4️⃣ Devolver resultado
 */
export const checkIn = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    /**
     * 👤 Usuario JWT
     */
    const user =
      (req as any).user;

    /**
     * 🧠 Ejecutar check-in
     */
    const result =
      await attendanceService.checkIn(
        user.id
      );

    /**
     * ✅ Respuesta
     */
    res.json({

      success: true,

      message:
        "Check-in realizado correctamente",

      data: result,
    });

  }
  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 🔴 CHECK-OUT                                               */
/* ========================================================= */

/**
 * Registrar salida del usuario
 *
 * Flujo:
 *
 * 1️⃣ Buscar attendance abierta
 * 2️⃣ Calcular tiempo trabajado
 * 3️⃣ Evaluar:
 *
 * ✔ tardanza
 * ✔ salida anticipada
 * ✔ horas extra
 *
 * 4️⃣ Cerrar jornada
 */
export const checkOut = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    /**
     * 👤 Usuario autenticado
     */
    const user =
      (req as any).user;

    /**
     * 🧠 Ejecutar checkout
     */
    const result =
      await attendanceService.checkOut(
        user.id
      );

    /**
     * ✅ Respuesta
     */
    return res.json({

      success: true,

      message:
        "Check-out realizado correctamente",

      data: result,
    });

  }
  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 📊 HISTORIAL PERSONAL                                      */
/* ========================================================= */

/**
 * Obtener historial
 * del usuario autenticado
 *
 * Devuelve:
 *
 * ✔ ingresos
 * ✔ salidas
 * ✔ tardanzas
 * ✔ horas extra
 */
export const getMyAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    /**
     * 👤 Usuario JWT
     */
    const user =
      (req as any).user;

    /**
     * 📄 Obtener historial
     */
    const result =
      await attendanceService
      .getUserAttendances(
        user.id
      );

    /**
     * ✅ Respuesta
     */
    res.json({

      success: true,

      message:
        "Historial obtenido correctamente",

      data: result,
    });

  }
  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 📊 HISTORIAL POR USUARIO                                   */
/* ========================================================= */

/**
 * Obtener historial
 * de cualquier empleado
 *
 * Uso:
 *
 * ✔ RRHH
 * ✔ Supervisores
 * ✔ Reportes
 * ✔ Auditorías
 */
export const getUserAttendances = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    /**
     * 🆔 User ID
     */
    const userId =
      Number(
        req.params.userId
      );

    /**
     * 📄 Obtener historial
     */
    const attendances =
      await attendanceService
      .getUserAttendances(
        userId
      );

    /**
     * ✅ Respuesta
     */
    return res.status(200).json({

      success: true,

      data: attendances,
    });

  }
  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 🟢 ATTENDANCE ABIERTA                                      */
/* ========================================================= */

/**
 * Devuelve la jornada activa
 *
 * Resultado:
 *
 * ✅ Attendance abierta
 * ❌ null
 *
 * Se utiliza para:
 *
 * - Mostrar botón Check-In
 * - Mostrar botón Check-Out
 * - Saber quién está trabajando
 */
export const getOpenAttendance = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    /**
     * 👤 Usuario JWT
     */
    const user =
      (req as any).user;

    /**
     * 🔍 Buscar attendance
     */
    const attendance =
      await attendanceService
      .getOpenAttendance(
        user.id
      );

    /**
     * ✅ Respuesta
     */
    return res.status(200).json({

      success: true,

      data: attendance,
    });

  }
  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 📋 TODAS LAS ASISTENCIAS                                   */
/* ========================================================= */

/**
 * Obtener listado global
 * de asistencias
 *
 * Uso:
 *
 * ✔ RRHH
 * ✔ Admin
 * ✔ Reportes
 * ✔ Auditorías
 *
 * Flujo:
 *
 * Controller
 * ↓
 * attendance.service
 * ↓
 * Prisma
 * ↓
 * PostgreSQL
 */
export const getAllAttendances = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    /**
     * 🧠 Obtener registros
     */
    const attendances =
      await attendanceService
      .getAllAttendances();

    /**
     * ✅ Respuesta
     */
    return res.status(200).json({

      success: true,

      data: attendances,
    });

  }
  catch (error) {

    next(error);

  }

};