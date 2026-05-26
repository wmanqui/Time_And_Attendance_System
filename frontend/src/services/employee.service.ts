/**
 * =========================================================
 * 👨‍💼 EMPLOYEE SERVICE
 * =========================================================
 *
 * Servicio encargado de la comunicación entre el frontend
 * y el backend para la gestión de empleados.
 *
 * Funciones disponibles:
 *
 * ✔ Crear empleado
 * ✔ Obtener lista de empleados
 * ✔ Obtener empleado por ID
 * ✔ Actualizar empleado
 * ✔ Eliminar empleado
 * ✔ Asignar turno a empleado
 *
 * Backend utilizado:
 *
 * POST   /employees
 * GET    /employees
 * GET    /employees/:id
 * PUT    /employees/:id
 * DELETE /employees/:id
 * PUT    /employees/:id/shift
 *
 * =========================================================
 */

import api from "@/lib/axios";


/* ========================================================= */
/* 👨‍💼 CREAR EMPLEADO */
/* ========================================================= */

/**
 * Crear nuevo empleado
 *
 * Backend:
 *
 * POST /employees
 */
export const createEmployee =
async (

  name:string,

  dni:string,

  position:string,

  email:string,

  password:string

)=>{

  /**
   * 🌐 Request backend
   */
  const response =
    await api.post(

      "/employees",

      {

        name,

        dni,

        position,

        email,

        password,

      }

    );

  return response.data;

};


/* ========================================================= */
/* 👥 OBTENER EMPLEADOS */
/* ========================================================= */

/**
 * Obtener lista completa
 * de empleados
 *
 * Backend:
 *
 * GET /employees
 */
export const getEmployees =
async()=>{

  /**
   * 🌐 Request backend
   */
  const response =
    await api.get(

      "/employees"

    );

  return response.data;

};


/* ========================================================= */
/* 👤 OBTENER EMPLEADO POR ID */
/* ========================================================= */

/**
 * Obtener información
 * individual de empleado
 *
 * Backend:
 *
 * GET /employees/:id
 */
export const getEmployeeById =
async (

  id:number

)=>{

  /**
   * 🌐 Request backend
   */
  const response =
    await api.get(

      `/employees/${id}`

    );

  return response.data;

};


/* ========================================================= */
/* ✏️ ACTUALIZAR EMPLEADO */
/* ========================================================= */

/**
 * Actualizar datos
 * del empleado
 *
 * Backend:
 *
 * PUT /employees/:id
 */
export const updateEmployee =
async (

  id:number,

  name:string,

  dni:string,

  position:string,

  email:string

)=>{

  /**
   * 🌐 Request backend
   */
  const response =
    await api.put(

      `/employees/${id}`,

      {

        name,

        dni,

        position,

        email,

      }

    );

  return response.data;

};


/* ========================================================= */
/* 🗑 ELIMINAR EMPLEADO */
/* ========================================================= */

/**
 * Eliminar empleado
 *
 * Backend:
 *
 * DELETE /employees/:id
 */
export const deleteEmployee =
async (

  employeeId:number

)=>{

  /**
   * 🌐 Request backend
   */
  const response =
    await api.delete(

      `/employees/${employeeId}`

    );

  return response.data;

};


/* ========================================================= */
/* 🗓 ASIGNAR TURNO */
/* ========================================================= */

/**
 * Asignar turno
 * a un empleado
 *
 * Backend:
 *
 * PUT /employees/:id/shift
 */
export const assignShiftToEmployee =
async (

  employeeId:number,

  shiftId:number

)=>{

  /**
   * 🌐 Request backend
   */
  const response =
    await api.put(

      `/employees/${employeeId}/shift`,

      {

        shiftId,

      }

    );

  return response.data;

};