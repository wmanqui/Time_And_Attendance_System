import axios from "axios";

/**
 * 🌐 Instancia global Axios
 */
const api = axios.create({

  /**
   * 🔗 Backend URL
   */
  baseURL: "http://localhost:3001",
});

/**
 * 🔐 Interceptor Request
 *
 * Se ejecuta ANTES de cada request
 */
api.interceptors.request.use(

  (config) => {

    /**
     * 📦 Obtener JWT
     */
    const token =
      localStorage.getItem("token");

    /**
     * ✅ Si existe token
     */
    if (token) {

      /**
       * 🔐 Agregar Authorization Header
       */
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) => {

    return Promise.reject(error);
  }
);

export default api;