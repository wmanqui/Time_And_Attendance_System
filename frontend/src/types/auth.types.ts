/* ========================================================= */
/* 📄 AUTH TYPES                                              */
/* ========================================================= */

/**
 * Tipados compartidos
 * para autenticación
 *
 * Utilizados por:
 *
 * ✔ Login
 * ✔ AuthContext
 * ✔ Dashboard
 * ✔ Navbar
 * ✔ Guards
 * ✔ Admin
 *
 * Flujo:
 *
 * Backend
 *
 * ↓
 *
 * LoginResponse
 *
 * ↓
 *
 * AuthContext
 *
 * ↓
 *
 * AuthUser
 */


/* ========================================================= */
/* 👤 USUARIO AUTENTICADO                                     */
/* ========================================================= */

/**
 * Usuario recibido
 * desde backend
 *
 * Ejemplo:
 *
 * {
 *   id:1,
 *   name:"Walter",
 *   email:"x@gmail.com",
 *   role:"admin"
 * }
 *
 * ⚠ FUTURO:
 *
 * name probablemente
 * migrará hacia:
 *
 * User
 * ↓
 * Employee
 * ↓
 * name
 */
export interface AuthUser {

  /**
   * 🆔 Usuario
   */
  id:
    number;


  /**
   * 👤 Nombre visible
   */
  name:
    string | null;


  /**
   * 📧 Email login
   */
  email:
    string;


  /**
   * 👑 Rol sistema
   *
   * Posibles:
   *
   * admin
   * rrhh
   * supervisor
   * employee
   */
  role:
    string;

}



/* ========================================================= */
/* 🔐 RESPUESTA LOGIN                                         */
/* ========================================================= */

/**
 * Respuesta esperada
 * del backend
 *
 * Ejemplo:
 *
 * {
 *   success:true,
 *
 *   data:{
 *
 *      user:{...},
 *
 *      token:"JWT"
 *   }
 * }
 */
export interface LoginResponse {

  /**
   * Resultado
   */
  success:
    boolean;



  /**
   * Payload login
   */
  data: {

    /**
     * 👤 Usuario
     */
    user:
      AuthUser;


    /**
     * 🎟 JWT
     */
    token:
      string;

  };

}