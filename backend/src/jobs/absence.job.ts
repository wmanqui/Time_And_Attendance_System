/* ========================================================= */
/* 🚫 JOB AUTOMÁTICO DE AUSENCIAS                            */
/* ========================================================= */

/**
 * Este archivo ejecuta automáticamente el
 * proceso de generación de ausencias.
 *
 * Flujo:
 *
 * 1️⃣ El scheduler se ejecuta
 * 2️⃣ Revisa empleados
 * 3️⃣ Verifica si ficharon
 * 4️⃣ Si superaron el límite:
 *     genera ausencia
 *
 * Frecuencia inicial:
 *
 * ✔ cada 1 minuto
 *
 * IMPORTANTE:
 *
 * Este archivo SOLO ejecuta el proceso.
 *
 * La lógica real permanece en:
 *
 * services/absence.service.ts
 */

/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import cron from "node-cron";

import {
  generateDailyAbsences,
}
from "../services/absence.service";


/* ========================================================= */
/* 🚫 INICIAR JOB                                            */
/* ========================================================= */

/**
 * Inicia el proceso automático
 * de generación de ausencias
 */
export const startAbsenceJob =
() => {

  console.log(
    "🚫 Job de ausencias iniciado"
  );

  /**
   * Ejecutar cada minuto
   *
   * Formato:
   *
   * ┌──────── minuto
   * │ ┌────── hora
   * │ │ ┌──── día
   * │ │ │ ┌── mes
   * │ │ │ │ ┌ semana
   * │ │ │ │ │
   * * * * * *
   */
  cron.schedule(

    "* * * * *",

    async () => {

      try {

        console.log(
          "⏱ Ejecutando revisión de ausencias..."
        );

        /**
         * Ejecutar lógica
         */
        const result =
          await generateDailyAbsences();

        console.log(
          "✅ Ausencias revisadas:",
          result
        );

      }

      catch(error){

        console.error(
          "❌ Error generando ausencias:",
          error
        );

      }

    }

  );

};