/**
 * =========================================================
 * 🌐 APP
 * =========================================================
 *
 * Configuración principal de Express.
 *
 * Responsabilidades:
 *
 * ✔ Inicializar aplicación HTTP
 * ✔ Registrar middlewares globales
 * ✔ Configurar seguridad
 * ✔ Habilitar CORS
 * ✔ Registrar rutas del sistema
 * ✔ Exponer endpoint de salud
 * ✔ Configurar manejo global de errores
 *
 * Estructura general:
 *
 * app.ts
 *      │
 *      ├── Seguridad
 *      │      ├── Helmet
 *      │      ├── Rate Limit
 *      │      └── CORS
 *      │
 *      ├── Middlewares base
 *      │      └── JSON Parser
 *      │
 *      ├── Rutas
 *      │      ├── Auth
 *      │      ├── Usuarios
 *      │      ├── Empleados
 *      │      ├── Turnos
 *      │      ├── Fichadas
 *      │      ├── Ausencias
 *      │      ├── Auto cierre
 *      │      └── RRHH
 *      │
 *      └── Error Handler
 *
 * Archivo:
 *
 * backend/src/app.ts
 * =========================================================
 */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import express
from "express";

import cors
from "cors";

import helmet
from "helmet";


/**
 * 🛡 Seguridad
 */
import {

  apiLimiter,

}
from "./middlewares/rateLimit.middleware";

/**
 * 🚨 Manejo global errores
 */
import {

  errorHandler,

}
from "./middlewares/error.middleware";


/**
 * 📍 Rutas
 */
import attendanceRoutes
from "./routes/attendance.routes";

import usersRoutes
from "./routes/users.routes";

import authRoutes
from "./routes/auth.routes";

import employeesRoutes
from "./routes/employees.routes";

import shiftRoutes
from "./routes/shifts.routes";

import absenceRoutes
from "./routes/absence.routes";

import autoCloseRoutes
from "./routes/autoClose.routes";

import rrhhSummaryRoutes
from "./routes/rrhhSummary.routes";


/* ========================================================= */
/* 🚀 APP EXPRESS                                            */
/* ========================================================= */

const app =
express();


/* ========================================================= */
/* 🛡 SEGURIDAD GLOBAL                                        */
/* ========================================================= */

/**
 * Limita cantidad de requests
 * para evitar abuso
 *
 * Ej:
 *
 * ✔ fuerza bruta
 * ✔ spam API
 * ✔ flooding
 */
app.use(
  apiLimiter
);


/**
 * Helmet agrega headers
 * de protección HTTP:
 *
 * ✔ XSS
 * ✔ Clickjacking
 * ✔ Ocultar servidor
 * ✔ Hardening API
 */
app.use(
  helmet()
);


/* ========================================================= */
/* 📦 MIDDLEWARES BASE                                       */
/* ========================================================= */

/**
 * Permite procesar:
 *
 * POST
 * PUT
 * PATCH
 *
 * leyendo:
 *
 * req.body
 */
app.use(
  express.json()
);


/**
 * Habilita comunicación
 * frontend ↔ backend
 */
app.use(

  cors({

    origin: [

      "http://localhost:3000",

    ],

    methods: [

      "GET",

      "POST",

      "PUT",

      "DELETE",

    ],

  })

);


/* ========================================================= */
/* 🧭 REGISTRO RUTAS                                         */
/* ========================================================= */

/**
 * 🔐 Login
 */
app.use(
  "/auth",
  authRoutes
);


/**
 * 👤 Usuarios técnicos
 */
app.use(
  "/users",
  usersRoutes
);


/**
 * 🕒 Fichadas
 */
app.use(
  "/attendance",
  attendanceRoutes
);


/**
 * 👥 Empleados
 */
app.use(
  "/employees",
  employeesRoutes
);


/**
 * 🗓 Turnos
 */
app.use(
  "/shift",
  shiftRoutes
);


/**
 * 🚫 Ausencias
 */
app.use(
  "/absence",
  absenceRoutes
);


/**
 * 🤖 Cierre automático
 */
app.use(
  "/auto-close",
  autoCloseRoutes
);


/**
 * 📊 Panel RRHH
 */
app.use(
  "/rrhh",
  rrhhSummaryRoutes
);


/* ========================================================= */
/* ❤️ HEALTH CHECK                                           */
/* ========================================================= */

/**
 * Endpoint de prueba
 *
 * Verifica:
 *
 * ✔ Backend activo
 * ✔ Express iniciado
 * ✔ Comunicación básica
 */
app.get(

  "/",

  (
    _req,
    res
  ) => {

    res.send(
      "Sistema de Fichaje API funcionando"
    );

  }

);


/* ========================================================= */
/* 🚨 ERROR HANDLER GLOBAL                                   */
/* ========================================================= */

/**
 * Debe ir SIEMPRE
 * al final
 *
 * Captura errores de:
 *
 * ✔ rutas
 * ✔ controllers
 * ✔ services
 * ✔ middlewares
 */
app.use(
  errorHandler
);


/* ========================================================= */
/* 📤 EXPORT APP                                             */
/* ========================================================= */

/**
 * server.ts
 * será responsable
 * de levantar HTTP
 */
export default app;