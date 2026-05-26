/* ========================================================= */
/* 📄 ARCHIVO: employees.controller.ts                       */
/* ========================================================= */
/**
 * Controlador principal de empleados
 *
 * Este módulo administra toda la lógica
 * HTTP relacionada con empleados reales
 * del sistema.
 *
 * Responsabilidades:
 *
 * ✔ Crear empleados
 *
 * ✔ Obtener empleados
 *
 * ✔ Consultar empleado individual
 *
 * ✔ Modificar datos laborales
 *
 * ✔ Eliminar empleados
 *
 * ✔ Asignar turnos
 *
 *
 * IMPORTANTE:
 *
 * Employee representa:
 *
 * nombre
 * DNI
 * puesto
 * turno
 * ingreso laboral
 *
 * User representa:
 *
 * login
 * password
 * permisos
 * autenticación
 *
 *
 * Flujo:
 *
 * Frontend
 *      │
 *      ▼
 * employees.controller
 *      │
 *      ▼
 * employees.service
 *      │
 *      ▼
 * Prisma
 *      │
 *      ▼
 * PostgreSQL
 *
 *
 * Funciones disponibles:
 *
 * createEmployee()
 *
 * getEmployees()
 *
 * getEmployeeById()
 *
 * updateEmployee()
 *
 * deleteEmployee()
 *
 * assignShift()
 *
 *
 * Futuras ampliaciones:
 *
 * suspendEmployee()
 *
 * reactivateEmployee()
 *
 * uploadPhoto()
 *
 * assignSupervisor()
 *
 * employeeHistory()
 */
/* ========================================================= */


/* ========================================================= */
/* 📦 IMPORTS                                                */
/* ========================================================= */

import {

  Request,

  Response,

  NextFunction,

}
from "express";


/**
 * 🧠 Servicios empleados
 */
import * as employeeService
from "../services/employees.service";


/**
 * 📤 Respuestas API
 */
import {
  successResponse
}
from "../utils/apiResponse";


/* ========================================================= */
/* 🧑 CREAR EMPLEADO                                         */
/* ========================================================= */

/**
 * Endpoint:
 *
 * POST /employees
 *
 * Función:
 *
 * Crear:
 *
 * ✔ User
 *
 * ✔ Employee
 *
 * Vincular ambos modelos
 */
export const createEmployee =
async (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /* ============================== */
    /* 📥 BODY                        */
    /* ============================== */

    const {

      name,

      dni,

      position,

      email,

      password,

    } = req.body;


    /* ============================== */
    /* 🧠 SERVICE                     */
    /* ============================== */

    const employee =
      await employeeService.createEmployee(

        name,

        dni,

        position,

        email,

        password

      );


    /* ============================== */
    /* ✅ RESPONSE                    */
    /* ============================== */

    return successResponse(

      res,

      employee,

      201

    );

  }

  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 📄 OBTENER EMPLEADOS                                      */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /employees
 *
 * Obtiene:
 *
 * ✔ datos empleado
 *
 * ✔ usuario
 *
 * ✔ turno
 */
export const getEmployees =
async (

  _req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    const employees =
      await employeeService.getEmployees();


    return successResponse(

      res,

      employees

    );

  }

  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 📄 OBTENER EMPLEADO POR ID                                */
/* ========================================================= */

/**
 * Endpoint:
 *
 * GET /employees/:id
 *
 * Devuelve:
 *
 * empleado individual
 */
export const getEmployeeById =
async (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /* ============================== */
    /* 🆔 PARAMS                      */
    /* ============================== */

    const id =
      Number(
        req.params.id
      );


    /* ============================== */
    /* 🧠 SERVICE                     */
    /* ============================== */

    const employee =
      await employeeService
        .getEmployeeById(
          id
        );


    /* ============================== */
    /* ✅ RESPONSE                    */
    /* ============================== */

    return successResponse(

      res,

      employee

    );

  }

  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* ✏️ ACTUALIZAR EMPLEADO                                    */
/* ========================================================= */

/**
 * Endpoint:
 *
 * PUT /employees/:id
 *
 * Permite modificar:
 *
 * nombre
 *
 * DNI
 *
 * puesto
 *
 * email login
 */
export const updateEmployee =
async (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    const id =
      Number(
        req.params.id
      );


    const {

      name,

      dni,

      position,

      email,

    } = req.body;


    const employee =
      await employeeService
        .updateEmployee(

          id,

          name,

          dni,

          position,

          email

        );


    return successResponse(

      res,

      employee

    );

  }

  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 🗑 ELIMINAR EMPLEADO                                      */
/* ========================================================= */

/**
 * Endpoint:
 *
 * DELETE /employees/:id
 *
 * Elimina:
 *
 * ✔ attendances
 *
 * ✔ employee
 *
 * ✔ user
 */
export const deleteEmployee =
async (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    const employeeId =
      Number(
        req.params.id
      );


    await employeeService
      .deleteEmployee(
        employeeId
      );


    return successResponse(

      res,

      {

        message:
          "Empleado eliminado"

      }

    );

  }

  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 🗓 ASIGNAR TURNO                                          */
/* ========================================================= */

/**
 * Endpoint:
 *
 * PUT /employees/:id/shift
 *
 * Función:
 *
 * Asignar turno laboral
 *
 * Impacta en:
 *
 * ✔ tardanzas
 *
 * ✔ ausencias
 *
 * ✔ presencia
 *
 * ✔ salida anticipada
 *
 * ✔ horas extra
 */
export const assignShift =
async (

  req: Request,

  res: Response,

  next: NextFunction

) => {

  try {

    /* ============================== */
    /* 🆔 EMPLEADO                    */
    /* ============================== */

    const employeeId =
      Number(
        req.params.id
      );


    /* ============================== */
    /* 📥 BODY                        */
    /* ============================== */

    const {

      shiftId,

    } = req.body;


    /* ============================== */
    /* 🧠 SERVICE                     */
    /* ============================== */

    const employee =
      await employeeService
        .assignShiftToEmployee(

          employeeId,

          shiftId

        );


    /* ============================== */
    /* ✅ RESPONSE                    */
    /* ============================== */

    return successResponse(

      res,

      employee

    );

  }

  catch (error) {

    next(error);

  }

};


/* ========================================================= */
/* 🔚 FIN CONTROLADOR EMPLOYEES                              */
/* ========================================================= */