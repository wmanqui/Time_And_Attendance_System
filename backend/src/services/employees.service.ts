/* ========================================================= */
/* 👨‍💼 EMPLOYEES SERVICE */
/* ========================================================= */

/**
 * Servicio principal de empleados
 *
 * Funciones implementadas:
 *
 * ✔ Crear empleado
 * ✔ Obtener lista empleados
 * ✔ Obtener empleado individual
 * ✔ Actualizar empleado
 * ✔ Eliminar empleado
 * ✔ Asignar turno
 *
 * Relaciones utilizadas:
 *
 * Employee → User
 * Employee → Shift
 *
 * También incluye:
 *
 * ✔ Hash de contraseñas
 * ✔ Transacciones Prisma
 * ✔ Validaciones previas
 */

import prisma from "../config/prisma";
import bcrypt from "bcrypt";


/* ========================================================= */
/* 👨‍💼 CREAR EMPLEADO */
/* ========================================================= */

/**
 * Crea:
 *
 * 1. Usuario login
 * 2. Registro empleado
 * 3. Vinculación User ↔ Employee
 */
export const createEmployee = async (

  name:string,

  dni:string,

  position:string,

  email:string,

  password:string

)=>{

  /**
   * 🔐 Hash contraseña
   */
  const hashedPassword =
    await bcrypt.hash(
      password,
      10
    );

  /**
   * 🧠 Transacción
   */
  return await prisma.$transaction(

    async(tx)=>{

      /* ============================== */
      /* 👤 USER */
      /* ============================== */

      const user =
        await tx.user.create({

          data:{

            email,

            password:
              hashedPassword,

            role:
              "employee",

          },

        });


      /* ============================== */
      /* 👨‍💼 EMPLOYEE */
      /* ============================== */

      const employee =
        await tx.employee.create({

          data:{

            name,

            dni,

            position,

            userId:
              user.id,

          },

        });


      /* ============================== */
      /* 📤 RESPONSE */
      /* ============================== */

      return{

        userId:
          user.id,

        employeeId:
          employee.id,

        name:
          employee.name,

        email:
          user.email,

        position:
          employee.position,

      };

    }

  );

};


/* ========================================================= */
/* 📄 OBTENER EMPLEADOS */
/* ========================================================= */

/**
 * Devuelve:
 *
 * ✔ Datos empleado
 * ✔ Usuario asociado
 * ✔ Turno asignado
 */
export const getEmployees =
async()=>{

  return await prisma.employee.findMany({

    include:{

      /**
       * 👤 Usuario login
       */
      user:{

        select:{

          id:true,

          email:true,

          role:true,

          createdAt:true,

        },

      },

      /**
       * 🗓 Turno
       */
      shift:true,

    },

    orderBy:{

      id:"desc",

    },

  });

};


/* ========================================================= */
/* 📄 OBTENER EMPLEADO */
/* ========================================================= */

/**
 * Obtener empleado individual
 */
export const getEmployeeById =
async(
  id:number
)=>{

  return await prisma.employee.findUnique({

    where:{
      id,
    },

    include:{

      user:true,

      shift:true,

    },

  });

};


/* ========================================================= */
/* ✏️ ACTUALIZAR EMPLEADO */
/* ========================================================= */

/**
 * Actualiza:
 *
 * ✔ Datos empleado
 * ✔ Email usuario
 */
export const updateEmployee =
async(

  id:number,

  name:string,

  dni:string,

  position:string,

  email:string

)=>{

  return await prisma.employee.update({

    where:{
      id,
    },

    data:{

      name,

      dni,

      position,

      user:{

        update:{

          email,

        },

      },

    },

    include:{

      user:true,

      shift:true,

    },

  });

};


/* ========================================================= */
/* 🗑 ELIMINAR EMPLEADO */
/* ========================================================= */

/**
 * Elimina:
 *
 * Attendance
 * Employee
 * User
 */
export const deleteEmployee =
async(
  employeeId:number
)=>{

  /**
   * 🔍 Buscar empleado
   */
  const employee =
    await prisma.employee.findUnique({

      where:{
        id:employeeId,
      },

    });

  if(!employee){

    throw new Error(
      "Empleado no encontrado"
    );

  }

  /**
   * 🧠 Transacción
   */
  return await prisma.$transaction(

    async(tx)=>{

      /**
       * 🗑 Attendance
       */
      await tx.attendance.deleteMany({

        where:{

          userId:
            employee.userId,

        },

      });


      /**
       * 🗑 Employee
       */
      await tx.employee.delete({

        where:{

          id:
            employeeId,

        },

      });


      /**
       * 🗑 User
       */
      await tx.user.delete({

        where:{

          id:
            employee.userId,

        },

      });

    }

  );

};


/* ========================================================= */
/* 🗓 ASIGNAR TURNO */
/* ========================================================= */

/**
 * Asigna un turno existente
 * a un empleado
 */
export const assignShiftToEmployee =
async(

  employeeId:number,

  shiftId:number

)=>{

  /**
   * 🔍 Empleado
   */
  const employee =
    await prisma.employee.findUnique({

      where:{
        id:employeeId,
      },

    });

  if(!employee){

    throw new Error(
      "Empleado no encontrado"
    );

  }


  /**
   * 🔍 Turno
   */
  const shift =
    await prisma.shift.findUnique({

      where:{
        id:shiftId,
      },

    });

  if(!shift){

    throw new Error(
      "Turno no encontrado"
    );

  }


  /**
   * 💾 Guardar asignación
   */
  return await prisma.employee.update({

    where:{

      id:
        employeeId,

    },

    data:{

      shiftId,

    },

    include:{

      shift:true,

      user:true,

    },

  });

};