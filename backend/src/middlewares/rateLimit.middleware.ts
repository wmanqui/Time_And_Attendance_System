/* ========================================================= */
/* 📄 RATE LIMIT MIDDLEWARE                                  */
/* ========================================================= */

/**
 * Middleware global de limitación
 * de solicitudes HTTP
 *
 * Responsabilidades:
 *
 * ✔ Limitar requests por IP
 * ✔ Reducir ataques de fuerza bruta
 * ✔ Evitar spam
 * ✔ Mitigar abuso de endpoints
 * ✔ Proteger login y API pública
 *
 * Librería utilizada:
 *
 * express-rate-limit
 *
 * Configuración actual:
 *
 * Ventana:
 * 15 minutos
 *
 * Máximo:
 * 100 requests
 *
 * Resultado:
 *
 * Si el usuario supera el límite:
 *
 * HTTP 429
 *
 * Respuesta:
 *
 * {
 *   success:false,
 *   message:
 *   "Demasiadas solicitudes..."
 * }
 *
 * Middleware aplicado en:
 *
 * app.ts
 *
 * app.use(apiLimiter)
 */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import rateLimit
from "express-rate-limit";


/* ========================================================= */
/* 🚦 LIMITADOR GLOBAL                                       */
/* ========================================================= */

/**
 * Limita cantidad
 * de solicitudes
 * por IP
 */
export const apiLimiter =
rateLimit({

  /**
   * =====================================
   * ⏱ Ventana de tiempo
   * =====================================
   *
   * 15 minutos
   */
  windowMs:

    15

    *

    60

    *

    1000,

  /**
   * =====================================
   * 🔢 Máximo requests
   * =====================================
   *
   * Permitidos por IP
   */
  max: 100,

  /**
   * =====================================
   * 🚫 Respuesta bloqueo
   * =====================================
   */
  message: {

    success: false,

    message:
      "Demasiadas solicitudes, intenta más tarde",
  },

});