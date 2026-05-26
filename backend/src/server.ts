/**
 * =========================================================
 * 🚀 SERVER
 * =========================================================
 *
 * Punto de entrada principal del backend.
 *
 * Responsabilidades:
 *
 * ✔ Inicializar Express
 * ✔ Levantar servidor HTTP
 * ✔ Mostrar estado de inicio
 * ✔ Iniciar procesos automáticos
 * ✔ Ejecutar tareas programadas
 *
 * Tareas automáticas actuales:
 *
 * 🚫 Generación automática de ausencias
 *
 * Flujo:
 *
 * Servidor inicia
 *        ↓
 * Express queda disponible
 *        ↓
 * Se inicia scheduler
 *        ↓
 * Revisión periódica de ausencias
 *
 * Archivo:
 *
 * backend/src/server.ts
 * =========================================================
 */

/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

/**
 * 🌐 Aplicación Express
 */
import app
from "./app";

/**
 * 🚫 Job automático de ausencias
 */
import {

  startAbsenceJob,

}
from "./jobs/absence.job";


/* ========================================================= */
/* ⚙ CONFIGURACIÓN                                           */
/* ========================================================= */

/**
 * Puerto backend
 */
const PORT =
3001;


/* ========================================================= */
/* 🚀 INICIAR SERVIDOR                                       */
/* ========================================================= */

app.listen(

  PORT,

  () => {

    /**
     * 📢 Log inicio servidor
     */
    console.log(

      `🚀 Servidor iniciado: http://localhost:${PORT}`

    );

    /**
     * 🚫 Iniciar revisión automática
     * de ausencias
     */
    startAbsenceJob();

    /**
     * 📢 Confirmación scheduler
     */
    console.log(
      "🚫 Job de ausencias iniciado"
    );

  }

);