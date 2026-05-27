/* ========================================================= */
/* 📄 ATTENDANCE TYPES                                        */
/* ========================================================= */

/**
 * Tipados compartidos
 * para asistencias
 *
 * Utilizados por:
 *
 * ✔ Dashboard
 * ✔ Historial
 * ✔ RRHH
 * ✔ Reportes
 * ✔ Horas extra
 * ✔ Ausencias
 *
 * Flujo:
 *
 * Backend
 *
 * ↓
 *
 * Attendance Service
 *
 * ↓
 *
 * API
 *
 * ↓
 *
 * Frontend
 */


/* ========================================================= */
/* 📊 ATTENDANCE                                              */
/* ========================================================= */

/**
 * Fichaje individual
 *
 * Ejemplo:
 *
 * Entrada:
 * 08:00
 *
 * Salida:
 * 17:00
 *
 * workedMinutes:
 * 540
 *
 * ⚠ FUTURO:
 *
 * Este modelo crecerá con:
 *
 * isLate
 * lateMinutes
 * isEarlyExit
 * extraMinutes
 * dailyStatus
 * autoClosed
 */
export interface Attendance {

  /**
   * 🆔 Fichaje
   */
  id:
    number;


  /**
   * 👤 Usuario
   */
  userId:
    number;


  /**
   * 🟢 Entrada
   */
  checkIn:
    string;


  /**
   * 🔴 Salida
   */
  checkOut:
    string | null;


  /**
   * 📅 Fecha creación
   */
  createdAt:
    string;


  /**
   * ⏱ Tiempo trabajado
   *
   * Minutos
   */
  workedMinutes:
    number | null;

}