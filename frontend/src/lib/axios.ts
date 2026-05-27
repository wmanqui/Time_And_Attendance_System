/* ========================================================= */
/* 📄 AXIOS CLIENT                                             */
/* ========================================================= */

/**
 * Cliente HTTP global
 * del frontend
 *
 * Responsabilidades:
 *
 * ✔ Configurar backend
 * ✔ Adjuntar JWT
 * ✔ Centralizar requests
 * ✔ Compartir configuración
 *
 * Flujo:
 *
 * Page
 *
 * ↓
 *
 * Service
 *
 * ↓
 *
 * Axios
 *
 * ↓
 *
 * Backend API
 *
 * Endpoints futuros:
 *
 * auth
 * attendance
 * employees
 * rrhh
 * shifts
 * reports
 */


/* ========================================================= */
/* 📦 IMPORTS                                                 */
/* ========================================================= */

import axios
from "axios";


/* ========================================================= */
/* 🌐 INSTANCIA AXIOS                                         */
/* ========================================================= */

/**
 * Cliente compartido
 *
 * Backend actual:
 *
 * localhost:3001
 *
 * ⚠ FUTURO:
 *
 * mover a:
 *
 * .env
 */
const api =
axios.create({

  /**
   * 🔗 URL backend
   */
  baseURL:

    "http://localhost:3001",

});



/* ========================================================= */
/* 🔐 REQUEST INTERCEPTOR                                     */
/* ========================================================= */

/**
 * Se ejecuta:
 *
 * ANTES de cada request
 *
 * Responsabilidades:
 *
 * ✔ Leer JWT
 * ✔ Agregar Authorization
 *
 * Resultado:
 *
 * Authorization:
 *
 * Bearer TOKEN
 */
api.interceptors.request.use(

  (
    config
  ) => {

    /**
     * =============================
     * 📦 OBTENER TOKEN
     * =============================
     */
    const token =

      localStorage.getItem(
        "token"
      );



    /**
     * =============================
     * 🔐 AGREGAR JWT
     * =============================
     */
    if (token) {

      config.headers.Authorization =

      `Bearer ${token}`;

    }



    /**
     * ✅ Continuar request
     */
    return config;

  },



  /**
   * =============================
   * ❌ ERROR REQUEST
   * =============================
   */
  (
    error
  ) => {

    return Promise.reject(
      error
    );

  }

);


/* ========================================================= */
/* 📤 EXPORT CLIENT                                           */
/* ========================================================= */

export default api;